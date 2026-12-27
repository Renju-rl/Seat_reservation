from database import engine, base
from sqlalchemy import inspect

# Check existing food table columns
inspector = inspect(engine)

existing_columns = [
    column["name"]
    for column in inspector.get_columns("food")
]

# New columns to add
new_columns = {
    "description": "VARCHAR(500)",
    "spice_level": "VARCHAR(20) NOT NULL DEFAULT 'Medium'",
    "is_available": "BOOLEAN NOT NULL DEFAULT 1",
    "serves_people": "INTEGER NOT NULL DEFAULT 1",
    "tags": "VARCHAR(300)"
}

# Add only missing columns
with engine.begin() as connection:

    for column_name, column_type in new_columns.items():

        if column_name not in existing_columns:

            connection.exec_driver_sql(
                f"ALTER TABLE food ADD COLUMN {column_name} {column_type}"
            )

            print(f"{column_name} added successfully")

        else:
            print(f"{column_name} already exists")

print("Database update completed!")