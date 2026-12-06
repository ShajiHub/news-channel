# Module 5: SQL and databases

**Learner handout · 3 lessons, before Django · NB News course**  
Shaji Creative Labs, Coding for Future program

So far the NB News stories live in a JavaScript array (module 3) and a file the Python news desk rewrites (module 4). Real websites keep their data in a **database**. This module is a heads-up on databases and **SQL**, the language used to talk to them, so that Django's models, migrations and admin in module 6 make sense.

**How to use this handout:** load the practice database, then type every query yourself. Answers are at the end. Lessons: [`curriculum/module-05-sql-databases`](../../curriculum/module-05-sql-databases/). Practice files: [`sql/nbnews.sql`](../../sql/nbnews.sql) and [`sql/try_sql.py`](../../sql/try_sql.py).

**Setup:** install [DB Browser for SQLite](https://sqlitebrowser.org/dl/) (free). Choose **New Database**, save it as `nbnews.db`, open the **Execute SQL** tab, paste in `sql/nbnews.sql` and press Run (the ▶ button). Run the file again any time to start fresh. Python already includes SQLite, so `python sql/try_sql.py` works with nothing extra to install.

---

## Lesson 1: Databases, tables and SELECT

**Why a database?** A file like `news-data.js` is fine for four stories and one person. A database lets many visitors save at the same time, keeps data safe when the server restarts, and searches, sorts and counts quickly.

**Words to know**

| Word | Meaning | NB News example |
|---|---|---|
| Database | A set of tables | `nbnews.db` |
| Table | Rows and columns, like a spreadsheet | `stories` |
| Column | A named field with a type | `title TEXT` |
| Row | One record | one story |
| Primary key | A number that names each row | `id` |

SQLite types: `INTEGER`, `REAL` (decimals), `TEXT`, and `NULL` for "no value".

```sql
CREATE TABLE stories (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    category    TEXT NOT NULL,
    title       TEXT NOT NULL,
    summary     TEXT,
    views       INTEGER DEFAULT 0,
    reporter_id INTEGER REFERENCES reporters(id),
    created_at  TEXT DEFAULT CURRENT_TIMESTAMP
);
```

Each object in `news-data.js` is a row; each key (`category`, `title`) is a column.

**Reading with SELECT**

```sql
SELECT * FROM stories;                         -- every column, every row
SELECT title, category FROM stories;           -- two columns

SELECT title FROM stories WHERE category = 'Sports';
SELECT title FROM stories WHERE views > 100 AND category = 'World';
SELECT title FROM stories WHERE title LIKE '%city%';   -- % means "anything"

SELECT title, views FROM stories ORDER BY views DESC LIMIT 3;

SELECT COUNT(*) FROM stories;
SELECT category, COUNT(*) FROM stories GROUP BY category;
SELECT SUM(views) FROM stories;
```

- Keywords are written in CAPITALS by habit; every statement ends with `;`.
- Text goes in **single** quotes: `'Sports'`.
- `<>` means "not equal".

## Lesson 2: INSERT, UPDATE and DELETE

Every app does four things to data, called **CRUD**:

| | SQL | NB News |
|---|---|---|
| **C**reate | `INSERT INTO` | a visitor sends the contact form |
| **R**ead | `SELECT` | the home page shows stories |
| **U**pdate | `UPDATE ... SET` | count one more view |
| **D**elete | `DELETE FROM` | remove a spam message |

```sql
INSERT INTO contact_messages (first_name, last_name, email, subject, message)
VALUES ('Priya', 'Nair', 'priya@example.com', 'Hi', 'Hello NB News');

UPDATE stories SET views = views + 1 WHERE id = 2;

DELETE FROM contact_messages WHERE id = 3;
```

- Columns you leave out get their `DEFAULT` (`sent_at` gets the current time) or `NULL`.
- **Always write the `WHERE` first.** `UPDATE stories SET views = 0;` with no `WHERE` changes **every** story. Run the same `WHERE` with `SELECT` first to see which rows will change.
- `NOT NULL` makes a column required, like `required` in an HTML form. The database refuses a row that breaks the rule.
- An apostrophe inside text is written twice: `'yesterday''s story'`.

## Lesson 3: JOIN, and SQL from Python and Django

The reporter's name is stored once, in `reporters`. Each story keeps only a number, `reporter_id`, that points to a reporter. This link is a **foreign key**. Change a reporter's name in one place and every story shows the new name.

```sql
SELECT stories.title, reporters.name
FROM stories
JOIN reporters ON stories.reporter_id = reporters.id;
```

`JOIN` keeps only rows that match. `LEFT JOIN` keeps every story, and shows `NULL` where there is no reporter.

**SQL from Python** with the built-in `sqlite3` module:

```python
import sqlite3

connection = sqlite3.connect("nbnews.db")
cursor = connection.cursor()

category = input("Section? ").title()
rows = cursor.execute("SELECT title FROM stories WHERE category = ?", (category,)).fetchall()
for (title,) in rows:
    print(title)

cursor.execute("INSERT INTO contact_messages (first_name, last_name, email, message) VALUES (?, ?, ?, ?)",
               ("Sam", "Reader", "sam@example.com", "Hello"))
connection.commit()      # save the change
connection.close()
```

**Never** build SQL by joining what a user typed into the string. Someone could type SQL of their own (**SQL injection**). The `?` placeholders let `sqlite3` fill the values in safely.

**From SQL to Django (module 6)**

| You write SQL | Django writes it for you |
|---|---|
| `CREATE TABLE stories (...)` | `class Story(models.Model)`, then `makemigrations` and `migrate` |
| `SELECT * FROM stories` | `Story.objects.all()` |
| `... WHERE category = 'Sports'` | `Story.objects.filter(category="Sports")` |
| `INSERT INTO contact_messages ...` | `form.save()` |

Django keeps its tables in `db.sqlite3`. After module 6 lesson 3, open it in DB Browser and find the table `news_story`: Django and SQL are looking at the same rows.

---

## Common mistakes

- Double quotes for text (`"Sports"`). Use single quotes in SQL.
- Forgetting the `;` at the end of a statement.
- `UPDATE` or `DELETE` without `WHERE`.
- Forgetting `connection.commit()` in Python: the change is lost when the program ends.

## Exercises

Use the practice database from `sql/nbnews.sql`.

1. List only the titles of the World stories.
2. List all stories, most-read first.
3. Find every story whose title contains the word `city`.
4. How many stories does each category have?
5. Write the query for the home page cards: category, title, summary and image of the four newest stories.
6. Insert a contact message from Lee Wong (`lee@example.com`), subject `Weather`, message `Please add a 14-day forecast.`
7. Try to insert a message with no email. What happens, and why?
8. A reader opened "Film festival opens downtown" five times. Add 5 to its views.
9. Delete the message whose subject is `Correction`. What should you run first?
10. Run the `JOIN` above. Which story is missing, and why? How do you include it?
11. Count the stories each reporter has written.
12. Why does `try_sql.py` use `?` instead of an f-string to put the category into the query?

## Answers

1. `SELECT title FROM stories WHERE category = 'World';`
2. `SELECT * FROM stories ORDER BY views DESC;`
3. `SELECT title FROM stories WHERE title LIKE '%city%';` (two stories: the city final and the winter walks)
4. `SELECT category, COUNT(*) FROM stories GROUP BY category;` (Entertainment 1, Lifestyle 1, Sports 2, World 2)
5.
   ```sql
   SELECT category, title, summary, image
   FROM stories
   ORDER BY created_at DESC, id DESC
   LIMIT 4;
   ```
6.
   ```sql
   INSERT INTO contact_messages (first_name, last_name, email, subject, message)
   VALUES ('Lee', 'Wong', 'lee@example.com', 'Weather', 'Please add a 14-day forecast.');
   ```
7. The database refuses it with `NOT NULL constraint failed: contact_messages.email`, because the table says `email TEXT NOT NULL`.
8. `UPDATE stories SET views = views + 5 WHERE title = 'Film festival opens downtown';` (or `WHERE id = 3`)
9. First `SELECT * FROM contact_messages WHERE subject = 'Correction';` to check which rows match, then `DELETE FROM contact_messages WHERE subject = 'Correction';`
10. "New bridge connects two cities" is missing: its `reporter_id` is `NULL`, so a plain `JOIN` finds no matching reporter. Use `LEFT JOIN` to keep it (its reporter shows as `NULL`).
11.
    ```sql
    SELECT reporters.name, COUNT(*)
    FROM stories
    JOIN reporters ON stories.reporter_id = reporters.id
    GROUP BY reporters.name;
    ```
    (Ann 2, Mia 1, Raj 1, Sam 1)
12. The category comes from the user. Joining it into the SQL string would let someone type SQL of their own (SQL injection). With `?`, `sqlite3` treats it only as a value.

## Check yourself

- [ ] I can explain database, table, row, column and primary key.
- [ ] I can filter, sort, limit and count with `SELECT`.
- [ ] I can add, change and remove rows, and I always write `WHERE` first.
- [ ] I can join stories to reporters and run SQL safely from Python.
- [ ] I can say which Django line matches which SQL statement.
