import pandas as pd

df = pd.read_excel("help.xls")

# df.to_dict(orient='records')

cities = {}
for row in df.to_dict(orient="records"):
    cities[str(row["number"])] = [
        *cities.get(row["number"], []),
        {"city": row["city"], "dest": row["DEST"]},
    ]


def get_dest(number, cit):
    query = [city["dest"] for city in cities.get(number, []) if city["city"] == cit]
    if query:
        return query[0]
    return cities.get(number, [{"dest": "Not Found"}])[0]["dest"]
