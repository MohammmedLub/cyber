# Incident pipeline

Turns an incident export into anonymous totals, on your own computer. Tested with 2,057,739 invented rows: under 3 seconds in total on the test machine.

**Before you start:** the export belongs to the company. Ask your manager for permission, and run this on the company computer. Do not send the export to a private address or to an AI tool.

Export only the columns you need: Short description, Category, Priority, Assignment group, Business service, Reassignment count, Opened, Resolved, Resolution code. Use CSV, one file per month: an Excel sheet stops at 1,048,576 rows.

```
pip install -r requirements.txt
python incidents.py build "data/local/*.csv" --out data/local/incidents.parquet
python incidents.py report data/local/incidents.parquet --out data/local/report.json
```

Then open `../workplace/index.html`, go to *Incident totals* and load `report.json`.

The Parquet file holds no names, ticket numbers, device names or free text. It does hold team, service, category and code names, and so does the report: treat both as internal. Groups under 10 tickets are hidden in the report.

No export yet? `python incidents.py demo --rows 20000` makes invented data.
