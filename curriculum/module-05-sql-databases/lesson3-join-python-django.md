# Lesson 3: JOIN, and SQL from Python and Django

## Goal
Combine two tables, run SQL from a Python program, and see how Django turns models into tables.

## Topics
- Why two tables: the reporter's name is stored once in `reporters`; each story keeps only `reporter_id`. Change the name in one place and every story shows it.
- A **foreign key**: `reporter_id INTEGER REFERENCES reporters(id)`
- `JOIN ... ON`: `SELECT stories.title, reporters.name FROM stories JOIN reporters ON stories.reporter_id = reporters.id;`
- `LEFT JOIN` keeps rows that have no match (the story with no reporter)
- SQL from Python: `import sqlite3`, `connect`, `cursor.execute`, `fetchall`, `commit`, `close`
- `?` placeholders. Never join what a user typed into an SQL string: that is how **SQL injection** happens. The same idea as never trusting the browser alone in module 3.
- From SQL to Django: a model is a `CREATE TABLE`; `makemigrations` writes it, `migrate` runs it. `Story.objects.filter(category="Sports")` becomes `SELECT ... WHERE category = 'Sports'`.

## Class examples
- [`sql/try_sql.py`](../../sql/try_sql.py): builds the database, asks for a section, saves a message and runs a JOIN
- [`django-site/news/models.py`](../../django-site/news/models.py): the `Story` and `ContactMessage` models next to the `stories` and `contact_messages` tables in `nbnews.sql`

## Practice
1. Run the JOIN. One story is missing. Which one, and why? Change `JOIN` to `LEFT JOIN` and run it again.
2. Count the stories each reporter has written (JOIN, then `GROUP BY reporters.name`).
3. In `try_sql.py`, type `Sports` and then `sports`. Why do both work? (Look for `.title()`, from module 4.)
4. Add a menu to `try_sql.py`, like the news desk: 1. List stories, 2. Search a section, 3. Send a message, 4. Exit.

## Build it into NB News
Run `python sql/try_sql.py`. Then, after module 6 lesson 3, open the Django database with `python manage.py dbshell` (or open `django-site/db.sqlite3` in DB Browser) and find the table `news_story`. Run `SELECT title FROM news_story;` and compare it with what the admin shows. Django and SQL are looking at the same rows.
