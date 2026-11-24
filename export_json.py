import json
import pandas as pd

df = pd.read_csv("players_final.csv")

players = []
for _, row in df.iterrows():
    players.append({
        "name": row["name"],
        "club": row["current_club_name"] if pd.notna(row["current_club_name"]) else "",
        "group": row["group"],
        "position": row["sub_position"],
        "foot": row["foot"] if pd.notna(row["foot"]) else "",
        "age": round(float(row["age"]), 1),
        "value": int(row["market_value_in_eur"]),
        "chips": json.loads(row["chips"]),
    })

with open("frontend/public/players.json", "w") as file:
    json.dump(players, file, ensure_ascii=False)

print("Exported", len(players), "players to frontend/public/players.json")