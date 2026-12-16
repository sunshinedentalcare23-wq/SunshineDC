import json
from pathlib import Path

p = Path(r"d:\voidinkstudio_workspace\DentalCare\auto.json")
d = json.loads(p.read_text(encoding="utf-8"))
print("NAME:", d.get("name"))
print("NODES:", len(d.get("nodes", [])))
print("--- NODE LIST ---")
for n in d["nodes"]:
    print("-", n.get("name"), "|", n.get("type"))
print("--- CONNECTIONS ---")
for src, v in d.get("connections", {}).items():
    for t, arrs in v.items():
        for arr in arrs:
            for edge in arr:
                print(f"{src} -> {edge.get('node')} ({t})")
