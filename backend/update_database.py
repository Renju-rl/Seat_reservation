from database import engine
from sqlalchemy import text

with engine.begin() as connection:

    columns = [
        row[1]
        for row in connection.execute(text("PRAGMA table_info(reserve)"))
    ]

    if "status" not in columns:
        connection.execute(text(
            "ALTER TABLE reserve ADD COLUMN status VARCHAR(20) DEFAULT 'Pending' NOT NULL"
        ))

    if "rejection_reason" not in columns:
        connection.execute(text(
            "ALTER TABLE reserve ADD COLUMN rejection_reason VARCHAR(500)"
        ))

print("Database updated successfully!")