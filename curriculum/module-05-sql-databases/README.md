# Module 5: SQL and databases (a heads-up before Django)

So far the NB News stories live in a JavaScript array (module 3) and a file the Python news desk rewrites (module 4). Real websites keep their data in a **database**. This short module introduces databases and SQL, the language used to talk to them, so that the models, migrations and admin in module 6 make sense.

We use **SQLite**: the whole database is one file, nothing needs a server, and it is the database Django uses by default (`db.sqlite3`).

| Lesson | Topic | NB News step |
|---|---|---|
| 1 | [Databases, tables and SELECT](lesson1-tables-select.md) | Read the stories table: filter, sort and count |
| 2 | [INSERT, UPDATE and DELETE](lesson2-insert-update-delete.md) | Save, fix and remove contact messages |
| 3 | [JOIN, and SQL from Python and Django](lesson3-join-python-django.md) | Stories with their reporters; the same queries in Python and Django |

**Before lesson 1:** install [DB Browser for SQLite](https://sqlitebrowser.org/dl/) (free, Windows, Mac and Linux), or the **SQLite Viewer** extension in VS Code. Python already includes SQLite, so `python sql/try_sql.py` works with nothing extra to install.

**The practice database:** [`sql/nbnews.sql`](../../sql/nbnews.sql) creates three tables, `reporters`, `stories` and `contact_messages`, with sample rows taken from `site/js/news-data.js`. Open DB Browser, choose **New Database**, save it as `nbnews.db`, then paste the file into the **Execute SQL** tab and press Run (or run `sqlite3 nbnews.db < sql/nbnews.sql`). Run it again any time to start fresh.

**Module 5 checkpoint:** without looking at the notes, write the query that lists the three most-read Sports stories, and the query that saves a new contact message.
