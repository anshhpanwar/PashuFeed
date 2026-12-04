
from app.database import engine


nutrition_columns = {
    "crudeProteinPct": "FLOAT",
    "crudeFibrePct": "FLOAT",
    "fatPct": "FLOAT",
    "energyKcalPerKg": "FLOAT",
}

with engine.begin() as connection:
    existing_columns = {
        row[1]
        for row in connection.exec_driver_sql(
            "PRAGMA table_info(ingredients)"
        ).fetchall()
    }

    for column_name, column_type in nutrition_columns.items():
        if column_name not in existing_columns:
            connection.exec_driver_sql(
                f"ALTER TABLE ingredients ADD COLUMN "
                f"{column_name} {column_type}"
            )
            print(f"Added column: {column_name}")
        else:
            print(f"Already exists: {column_name}")

print("Nutrition database update completed.")
