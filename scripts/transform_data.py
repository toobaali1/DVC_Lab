import csv, json, sys, pathlib

def main(src_csv, dst_json):
    rows = []
    with open(src_csv, newline='', encoding='utf-8') as f:
        for r in csv.DictReader(f):
            rows.append({"month": r["month"], "units": int(r["units"])})

    pathlib.Path(dst_json).parent.mkdir(parents=True, exist_ok=True)
    with open(dst_json, "w", encoding="utf-8") as f:
        json.dump(rows, f, indent=2)

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: transform_data.py <src_csv> <dst_json>")
        sys.exit(1)
    main(sys.argv[1], sys.argv[2])
