"""Review a fictional directory export by stable ID. Python 3.10+, standard library only."""

import json


EXAMPLE_ROWS = [
    {"row_id": "row-001", "registration_id": "REG-17", "region": "North"},
    {"row_id": "row-002", "registration_id": " reg-17 ", "region": "Central"},
    {"row_id": "row-003", "registration_id": "", "region": "South"},
]


def reconcile(rows):
    groups = {}
    exceptions = []
    for row in rows:
        key = row["registration_id"].strip().upper()
        if not key:
            exceptions.append(row["row_id"])
            continue
        groups.setdefault(key, []).append(row)
    identified = []
    for key, observations in sorted(groups.items()):
        regions = sorted({row["region"] for row in observations})
        identified.append({
            "registration_id": key,
            "observations": [row["row_id"] for row in observations],
            "reported_regions": regions,
            "requires_region_review": len(regions) > 1,
        })
    return {"identified": identified, "missing_identifier_rows": exceptions}


if __name__ == "__main__":
    print(json.dumps(reconcile(EXAMPLE_ROWS), indent=2))
