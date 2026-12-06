# try_sql.py: run SQL from Python with the built-in sqlite3 module (module 5, lesson 3).
# Run it from the repository folder:   python sql/try_sql.py
# It builds sql/nbnews.db from nbnews.sql, then runs a few queries.
import sqlite3
from pathlib import Path

HERE = Path(__file__).parent

connection = sqlite3.connect(HERE / "nbnews.db")
cursor = connection.cursor()

# 1. Build the tables and the sample rows
cursor.executescript((HERE / "nbnews.sql").read_text(encoding="utf-8"))

# 2. SELECT: read rows. fetchall() gives a list of tuples.
print("All stories:")
for story_id, category, title in cursor.execute("SELECT id, category, title FROM stories"):
    print(f"  {story_id}. [{category}] {title}")

# 3. A question mark is a placeholder. Never build SQL by joining strings with what a user typed:
#    sqlite3 fills in ? safely, which stops SQL injection.
category = input("\nWhich section? (World, Sports, Entertainment, Lifestyle) ").strip().title()
rows = cursor.execute("SELECT title, views FROM stories WHERE category = ? ORDER BY views DESC", (category,)).fetchall()
if rows:
    for title, views in rows:
        print(f"  {title} ({views} views)")
else:
    print("  No stories in that section.")

# 4. INSERT: save a contact message, like the contact form in module 6 does
cursor.execute(
    "INSERT INTO contact_messages (first_name, last_name, email, subject, message) VALUES (?, ?, ?, ?, ?)",
    ("Sam", "Reader", "sam@example.com", "Hello", "Sent from try_sql.py"),
)
connection.commit()   # commit saves the change to the file
total = cursor.execute("SELECT COUNT(*) FROM contact_messages").fetchone()[0]
print(f"\nThere are now {total} contact messages.")

# 5. JOIN: each story with its reporter's name
print("\nStories and reporters:")
query = """
    SELECT stories.title, reporters.name
    FROM stories
    JOIN reporters ON stories.reporter_id = reporters.id
"""
for title, name in cursor.execute(query):
    print(f"  {title}, by {name}")

connection.close()
