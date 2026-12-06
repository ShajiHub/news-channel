# Lesson 1: Databases, tables and SELECT

## Goal
Know what a database is, read a table, and ask it questions with `SELECT`.

## Topics
- Why a database: many visitors at once, data that survives a restart, fast searching. Compare `news-data.js` (one file the program rewrites) with a table that many people can add to safely.
- Words: a **database** holds **tables**; a table has **columns** (name and type) and **rows** (one record each). The **primary key** (`id`) is a number that names each row.
- SQLite types: `INTEGER`, `REAL`, `TEXT`, and `NULL` for "no value"
- `CREATE TABLE stories ( id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, ... );`
- `SELECT * FROM stories;` and `SELECT title, category FROM stories;`
- `WHERE` with `=`, `<>`, `>`, `<`, `AND`, `OR`, `LIKE '%city%'`
- `ORDER BY views DESC`, `LIMIT 3`
- `COUNT(*)`, `SUM(views)`, `GROUP BY category`
- SQL keywords are written in capitals by habit, every statement ends with `;`, and text goes in single quotes `'Sports'`

## Class examples
- [`sql/nbnews.sql`](../../sql/nbnews.sql): read the three `CREATE TABLE` statements before you run anything. Which column links a story to a reporter?
- Compare the `stories` table with the array of objects in [`site/js/news-data.js`](../../site/js/news-data.js) and the dictionaries in [`python/news_desk.py`](../../python/news_desk.py): each object is a row, each key is a column.

## Practice
1. List only the titles of the World stories.
2. List all stories, most-read first.
3. Find every story whose title contains the word `city`.
4. How many stories does each category have? (Hint: `GROUP BY`.)

## Build it into NB News
Load `nbnews.sql` into `nbnews.db` and write the query for the home page's news cards: category, title, summary and image of the four newest stories.
```sql
SELECT category, title, summary, image
FROM stories
ORDER BY created_at DESC, id DESC
LIMIT 4;
```
In module 6, Django writes this same query for you when you type `Story.objects.all()[:4]`.
