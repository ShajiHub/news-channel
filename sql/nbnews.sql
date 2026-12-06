-- nbnews.sql: the NB News practice database (module 5, SQL and databases).
-- Run it with:   sqlite3 nbnews.db < nbnews.sql
-- or open it in DB Browser for SQLite (Execute SQL tab), or run:  python sql/try_sql.py
-- Running it again starts from a clean copy, because it drops the tables first.

DROP TABLE IF EXISTS stories;
DROP TABLE IF EXISTS reporters;
DROP TABLE IF EXISTS contact_messages;

-- Lesson 1: a table is like a spreadsheet. Each column has a name and a type.
CREATE TABLE reporters (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL,
    desk       TEXT NOT NULL           -- which section they write for
);

CREATE TABLE stories (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    category    TEXT NOT NULL,          -- World, Sports, Entertainment or Lifestyle
    title       TEXT NOT NULL,
    summary     TEXT,
    image       TEXT DEFAULT 'assets/bk/newsBG.jpg',
    views       INTEGER DEFAULT 0,
    reporter_id INTEGER REFERENCES reporters(id),   -- lesson 3: links a story to its reporter
    created_at  TEXT DEFAULT CURRENT_TIMESTAMP
);

-- The same columns as the ContactMessage model in django-site/news/models.py
CREATE TABLE contact_messages (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name  TEXT NOT NULL,
    email      TEXT NOT NULL,
    subject    TEXT,
    message    TEXT NOT NULL,
    sent_at    TEXT DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO reporters (name, desk) VALUES
    ('Sam',  'World'),
    ('Ann',  'Sports'),
    ('Raj',  'Entertainment'),
    ('Mia',  'Lifestyle');

-- The four starter stories from site/js/news-data.js, plus two more
INSERT INTO stories (category, title, summary, image, views, reporter_id) VALUES
    ('World', 'Leaders meet to talk about clean water',
     'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.', 'assets/bk/newsBG.jpg', 120, 1),
    ('Sports', 'Local team wins the city final',
     'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.', 'assets/bk/sBkg.jpg', 340, 2),
    ('Entertainment', 'Film festival opens downtown',
     'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.', 'assets/bk/newsBG.jpg', 95, 3),
    ('Lifestyle', 'Five easy winter walks in the city',
     'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.', 'assets/bk/sBkg.jpg', 210, 4),
    ('Sports', 'Youth league opens registration',
     'Sign-ups for the spring season start on Monday.', 'assets/bk/sBkg.jpg', 60, 2),
    ('World', 'New bridge connects two cities',
     'The bridge took three years to build.', 'assets/bk/newsBG.jpg', 180, NULL);

INSERT INTO contact_messages (first_name, last_name, email, subject, message) VALUES
    ('Priya', 'Nair',  'priya@example.com', 'Story idea', 'Please cover the new library opening.'),
    ('Tom',   'Lee',   'tom@example.com',   'Weather',    'The weather page is very useful, thanks!'),
    ('Ana',   'Silva', 'ana@example.com',   'Correction', 'The sports score in yesterday''s story was wrong.');
