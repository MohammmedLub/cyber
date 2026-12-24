import json
import sys
from pathlib import Path

import polars as pl
import pytest

sys.path.insert(0, str(Path(__file__).parents[1]))
import incidents as inc

HEAD = "Number,Caller,Short description,Priority,Assignment group,Business service,Reassignment count,Opened,Resolved\n"


def write(path, body, head=HEAD):
    path.write_text(head + body, encoding="utf-8")
    return str(path)


def test_personal_data_never_reaches_parquet_or_report(tmp_path):
    body = "".join(f"INC{i:07d},Zelda Quillfeather,Zelda Quillfeather MFA zelda@corp.example PC-{i},3,Desk,ERP,0,2025-01-01 08:00:00,2025-01-01 10:00:00\n" for i in range(12))
    out = tmp_path / "o.parquet"
    inc.build(write(tmp_path / "a.csv", body), str(out))
    dump = json.dumps(pl.read_parquet(out).to_dicts(), default=str) + json.dumps(inc.report(out))
    for secret in ("Zelda", "corp.example", "INC0", "PC-"):
        assert secret not in dump
    assert inc.report(out)["families"][0] == {"name": "identity", "tickets": 12, "share": 100.0, "median_hours": 2.0, "p90_hours": 2.0, "no_reassign_pct": 100.0}


@pytest.mark.parametrize("text,family", [
    ("Écran noir", "display and dock"), ("Wachtwoord vergeten", "identity"), ("Problème réseau", "network"),
    ("Zscaler stuck", "secure access"), ("SAP down", "business application"), ("Phishing mail", "security"),
    ("Something odd", "not classified"), ("", "not classified")])
def test_families(tmp_path, text, family):
    out = tmp_path / "o.parquet"
    inc.build(write(tmp_path / "a.csv", f"1,x,{text},3,Desk,ERP,0,2025-01-01 08:00:00,2025-01-01 09:00:00\n"), str(out))
    assert pl.read_parquet(out)["family"][0] == family


def test_small_groups_are_hidden(tmp_path):
    row = "1,x,MFA,3,{},ERP,0,2025-01-01 08:00:00,2025-01-01 09:00:00\n"
    out = tmp_path / "o.parquet"
    inc.build(write(tmp_path / "a.csv", row.format("Big") * 10 + row.format("Tiny") * 9), str(out))
    assert [t["name"] for t in inc.report(out)["teams"]] == ["Big"]


def test_french_headers_semicolons_missing_columns_and_bad_dates(tmp_path):
    body = "Mot de passe;Desk;01/02/2025 08:00:00;01/02/2025 11:00:00\n" * 10 + "Mot de passe;Desk;soon;never\n"
    out = tmp_path / "o.parquet"
    _, missing = inc.build(write(tmp_path / "a.csv", body, "Description brève;Groupe d'affectation;Ouvert;Résolu\n"), str(out))
    r = inc.report(out)
    assert r["families"][0]["median_hours"] == 3.0 and r["without_valid_times"] == 1
    assert "priority" in missing and r["priorities"] == []
    assert r["families"][0]["no_reassign_pct"] is None


def test_several_files_and_resolved_before_opened(tmp_path):
    write(tmp_path / "m1.csv", "1,x,VPN,3,Net,ERP,1,2025-01-01 08:00:00,2025-01-01 09:00:00\n")
    write(tmp_path / "m2.csv", "2,x,VPN,3,Net,ERP,1,2025-02-02 08:00:00,2025-02-01 08:00:00\n")
    out = tmp_path / "o.parquet"
    n, _ = inc.build(str(tmp_path / "m*.csv"), str(out))
    r = inc.report(out)
    assert (n, r["total"], r["without_valid_times"]) == (2, 2, 1)


def test_unknown_file_is_refused(tmp_path):
    with pytest.raises(SystemExit):
        inc.build(write(tmp_path / "a.csv", "1\n", "foo\n"), str(tmp_path / "o.parquet"))
