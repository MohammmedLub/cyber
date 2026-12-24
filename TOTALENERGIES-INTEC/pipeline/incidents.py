"""Local incident pipeline: export files -> anonymous Parquet -> totals.

Everything runs on this computer. Nothing is sent anywhere.

  python incidents.py demo   --rows 2000000 --out data/local/demo.csv
  python incidents.py build  "data/local/*.csv" --out data/local/incidents.parquet
  python incidents.py report data/local/incidents.parquet --out data/local/report.json

`build` never writes names, ticket numbers, device names or free text to the
Parquet file. Text is only read to choose a problem family, then dropped.
`report` hides every group smaller than MIN_GROUP.
"""
import argparse
import glob
import json
import sys
from pathlib import Path

import duckdb
import polars as pl

MIN_GROUP = 10

# Accepted column headers (lower case). First match wins.
COLUMNS = {
    "text": ["short description", "short_description", "description brève", "brève description", "korte beschrijving"],
    "priority": ["priority", "priorité", "prioriteit"],
    "category": ["category", "catégorie", "categorie"],
    "team": ["assignment group", "assignment_group", "groupe d'affectation", "toewijzingsgroep"],
    "service": ["business service", "business_service", "service", "service métier"],
    "close_code": ["resolution code", "close code", "close_code", "code de résolution"],
    "reassigned": ["reassignment count", "reassignment_count", "nombre de réaffectations"],
    "opened": ["opened", "opened at", "opened_at", "ouvert", "geopend"],
    "resolved": ["resolved", "resolved at", "resolved_at", "résolu", "opgelost"],
}

# Order matters: the first family that matches is used. EN / FR / NL words.
FAMILIES = [
    ("security", r"phish|malware|virus|suspicious|suspect|verdacht|ransom"),
    ("identity", r"\bmfa\b|authenticator|password|mot de passe|wachtwoord|\btap\b|locked|verrouill|vergrendeld|sign.?in"),
    ("secure access", r"zscaler|\bvpn\b|proxy"),
    ("network", r"network|réseau|netwerk|wi-?fi|\bdns\b|\bdhcp\b|ethernet"),
    ("display and dock", r"\bdock|screen|écran|scherm|monitor|display"),
    ("print", r"print|imprim|afdruk"),
    ("mobile", r"iphone|android|smartphone|mobile|téléphone|telefoon"),
    ("device management", r"intune|autopilot|complian|enrol"),
    ("business application", r"\bsap\b|\berp\b|\bcrm\b"),
    ("microsoft 365", r"outlook|teams|onedrive|sharepoint|mailbox|e-?mail"),
    ("windows and hardware", r"windows|laptop|bios|bitlocker|blue ?screen|bsod|slow|lent\b|traag|battery|batterie|batterij"),
]
DATE_FORMATS = ["%Y-%m-%d %H:%M:%S", "%d/%m/%Y %H:%M:%S", "%d-%m-%Y %H:%M:%S", "%d/%m/%Y %H:%M", "%Y-%m-%dT%H:%M:%S"]


def pick_columns(header):
    """Return {our name: header in the file} for the columns that exist."""
    known = {h.strip().lower(): h for h in header}
    return {name: known[a] for name, names in COLUMNS.items() for a in names[::-1] if a in known}


def read_any(path):
    if path.lower().endswith((".xlsx", ".xls")):
        return pl.read_excel(path, infer_schema_length=0).lazy()
    head = Path(path).open("rb").readline().decode("utf-8-sig", "replace")
    sep = max(",;\t", key=head.count)
    return pl.scan_csv(path, separator=sep, infer_schema_length=0, encoding="utf8-lossy", truncate_ragged_lines=False)


def to_date(col):
    return pl.coalesce([pl.col(col).str.strptime(pl.Datetime, f, strict=False) for f in DATE_FORMATS])


def anonymise(frame):
    found = pick_columns(frame.collect_schema().names())
    if "text" not in found and "category" not in found:
        raise SystemExit("No short description or category column found. Check the headers of the export.")
    text = pl.col(found["text"]).fill_null("").str.to_lowercase() if "text" in found else pl.lit("")
    family = pl.when(False).then(pl.lit(""))
    for name, words in FAMILIES:
        family = family.when(text.str.contains(words)).then(pl.lit(name))
    keep = [family.otherwise(pl.lit("not classified")).alias("family")]
    for name in ("priority", "category", "team", "service", "close_code"):
        source = pl.col(found[name]).str.strip_chars() if name in found else pl.lit(None, dtype=pl.String)
        keep.append(source.replace("", None).alias(name))
    keep.append((pl.col(found["reassigned"]).cast(pl.Int32, strict=False) if "reassigned" in found
                 else pl.lit(None, dtype=pl.Int32)).alias("reassigned"))
    opened = to_date(found["opened"]) if "opened" in found else pl.lit(None, dtype=pl.Datetime)
    resolved = to_date(found["resolved"]) if "resolved" in found else pl.lit(None, dtype=pl.Datetime)
    keep.append(opened.dt.strftime("%Y-%m").alias("month"))
    keep.append(((resolved - opened).dt.total_minutes() / 60).alias("hours"))
    return frame.select(keep), sorted(set(COLUMNS) - set(found))


def build(pattern, out):
    paths = sorted(glob.glob(pattern))
    if not paths:
        raise SystemExit(f"No files match {pattern}")
    frames, missing = [], set()
    for path in paths:
        frame, gaps = anonymise(read_any(path))
        frames.append(frame)
        missing |= set(gaps)
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    pl.concat(frames).sink_parquet(out)
    return len(paths), sorted(missing)


def report(parquet):
    db = duckdb.connect()
    db.execute("CREATE VIEW i AS SELECT * FROM read_parquet(?)".replace("?", "'" + str(parquet).replace("'", "''") + "'"))

    def rows(sql):
        cur = db.execute(sql)
        names = [c[0] for c in cur.description]
        return [dict(zip(names, r)) for r in cur.fetchall()]

    stats = """count(*) AS tickets,
        round(100.0 * count(*) / (SELECT count(*) FROM i), 1) AS share,
        round(median(hours) FILTER (hours >= 0), 1) AS median_hours,
        round(quantile_cont(hours, 0.9) FILTER (hours >= 0), 1) AS p90_hours,
        round(100.0 * count(*) FILTER (reassigned = 0) / nullif(count(reassigned), 0), 1) AS no_reassign_pct"""

    def group(col, limit=15):
        return rows(f"""SELECT {col} AS name, {stats} FROM i WHERE {col} IS NOT NULL
                        GROUP BY 1 HAVING count(*) >= {MIN_GROUP} ORDER BY tickets DESC, name LIMIT {limit}""")

    total, bad_dates, unknown = db.execute("""SELECT count(*), count(*) FILTER (hours IS NULL OR hours < 0),
        count(*) FILTER (family = 'not classified') FROM i""").fetchone()
    return {
        "total": total,
        "without_valid_times": bad_dates,
        "not_classified": unknown,
        "smallest_group_shown": MIN_GROUP,
        "families": group("family"),
        "priorities": group("priority"),
        "teams": group("team"),
        "services": group("service"),
        "close_codes": group("close_code"),
        "months": rows(f"""SELECT month AS name, count(*) AS tickets FROM i WHERE month IS NOT NULL
                           GROUP BY 1 HAVING count(*) >= {MIN_GROUP} ORDER BY 1"""),
        "problem_candidates": rows(f"""SELECT service, family, count(*) AS tickets,
                           round(median(hours) FILTER (hours >= 0), 1) AS median_hours FROM i
                           WHERE service IS NOT NULL AND family <> 'not classified'
                           GROUP BY 1, 2 HAVING count(*) >= {MIN_GROUP} ORDER BY tickets DESC, 1, 2 LIMIT 10"""),
    }


def demo(rows, out, seed=7):
    """Write invented incidents. The proportions mean nothing about any company."""
    import random
    rnd = random.Random(seed)
    samples = [
        ("MFA not working on new phone", "Identity", "Workplace"), ("Mot de passe oublié", "Identity", "Service desk"),
        ("Geen netwerk aan bureau", "Network", "Network"), ("Zscaler keeps connecting", "Network", "Network"),
        ("Écran externe noir après dock", "Hardware", "On-site IT"), ("SAP connection error", "Software", "Applications"),
        ("Outlook does not open", "Software", "Workplace"), ("Printer offline", "Hardware", "On-site IT"),
        ("Suspicious email received", "Security", "Security"), ("Laptop traag na update", "Hardware", "On-site IT"),
        ("Question from user", "Other", "Service desk"),
    ]
    services = ["ERP", "Collaboration", "Office network", "Workplace", "Identity"]
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    with open(out, "w", encoding="utf-8", newline="") as f:
        f.write("Number,Caller,Short description,Category,Priority,Assignment group,Business service,Reassignment count,Opened,Resolved,Resolution code\n")
        for n in range(rows):
            text, cat, team = rnd.choice(samples)
            month, day, hour = rnd.randint(1, 12), rnd.randint(1, 27), rnd.randint(7, 17)
            late = min(int(rnd.expovariate(1 / 6)), 20)
            end_day, end_hour = (day, hour + late) if hour + late < 24 else (day + 1, hour + late - 24)
            f.write(f"INC{n:08d},Demo Person {n % 5000},{text},{cat},{rnd.choice('3334442')} - Demo,{team},{rnd.choice(services)},"
                    f"{rnd.choice([0, 0, 0, 1, 1, 2])},2025-{month:02d}-{day:02d} {hour:02d}:00:00,2025-{month:02d}-{end_day:02d} {end_hour:02d}:30:00,"
                    f"{rnd.choice(['Solved (Permanently)', 'Solved (Work Around)', 'User training'])}\n")


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    d = sub.add_parser("demo"); d.add_argument("--rows", type=int, default=10000); d.add_argument("--out", default="data/local/demo.csv")
    b = sub.add_parser("build"); b.add_argument("files"); b.add_argument("--out", default="data/local/incidents.parquet")
    r = sub.add_parser("report"); r.add_argument("parquet"); r.add_argument("--out", default="data/local/report.json")
    a = p.parse_args(argv)
    if a.cmd == "demo":
        demo(a.rows, a.out); print(f"{a.rows} invented rows -> {a.out}")
    elif a.cmd == "build":
        n, missing = build(a.files, a.out); print(f"{n} file(s) -> {a.out}")
        if missing:
            print("Columns not found, left empty:", ", ".join(missing), file=sys.stderr)
    else:
        result = report(a.parquet)
        Path(a.out).write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"{result['total']} tickets, {result['not_classified']} not classified -> {a.out}")


if __name__ == "__main__":
    main()
