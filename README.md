# NB News: learn web development by building a news website

This repository is a beginner course. Over six modules you build **NB News**, a news channel website, starting with one HTML page and ending with a Django site that saves form data to a database.

## How the repository is organised

| Folder | What is in it |
|---|---|
| [`site/`](site/) | The NB News website. This is the working project that grows through the course. |
| [`curriculum/`](curriculum/) | The lessons: one folder per module, one file per day. Start here. |
| [`class-materials/`](class-materials/) | The instructor's class files, day by day, including the Python and Django days. `module-03-javascript/` and `module-04-python/` have the JavaScript and Python days from the Nov 2024, Jan 2025 and Mar 2025 cohorts; `module-06-django/` has more Django projects. |
| [`practice programs - HTML-CSS/`](practice%20programs%20-%20HTML-CSS/) | Short practice exercises for HTML, CSS and JavaScript. |
| [`sql/`](sql/) | The NB News practice database for module 5: `nbnews.sql` and `try_sql.py`. |
| [`presentations/`](presentations/) | One slide deck and one learner handout per module, for teaching and self-study. |
| [`python/`](python/) | The NB News Python programs from module 4: the readers' poll and the news desk. |
| [`django-site/`](django-site/) | NB News as a Django web application, the finished project from module 6. |

## The course

| Module | Days | What you learn | What the site gets |
|---|---|---|---|
| [1. HTML and CSS basics](curriculum/module-01-html-css-basics/) | 1 to 4 | Tags, page structure, class and id, colours, fonts, margin and padding | The home page with a nav bar and top story |
| [2. Layout, Bootstrap and multi-page sites](curriculum/module-02-layout-bootstrap-multipage/) | 5 to 11 | Positioning, Flexbox, grid, Bootstrap, cards, forms, responsive design | News cards, gallery, contact and weather pages, working on phones |
| [3. Forms and JavaScript](curriculum/module-03-forms-javascript/) | 12 to 16 | Variables, if, switch, functions, loops, arrays, events, RegEx validation, fetch | Greeting, news cards from data, dark theme, login modal, live sign-up checks, live weather |
| [4. Python](curriculum/module-04-python/) | 17 to 20 | Variables, print, if, while, for, functions, dictionaries, modules, files | A readers' poll and a news desk program that adds stories to the home page |
| [5. SQL and databases](curriculum/module-05-sql-databases/) | after Python | Tables, SELECT, WHERE, ORDER BY, INSERT, UPDATE, DELETE, JOIN, SQLite from Python | A practice database of stories, reporters and contact messages |
| [6. Django (or Flask)](curriculum/module-06-django/) | after SQL | Projects and apps, templates, static files, models, forms, admin, accounts | NB News served by Django: stories from the database, contact form saved, sign-up and login |

## Running the site

1. Install [VS Code](https://code.visualstudio.com/) and the **Live Server** extension.
2. Open this repository folder in VS Code.
3. Right-click `site/index.html` and choose **Open with Live Server**.

**See it online:** <https://shajihub.github.io/news-channel/> (published from `site/` by [`.github/workflows/pages.yml`](.github/workflows/pages.yml) whenever `main` changes).

To run the Django version, follow [`django-site/README.md`](django-site/README.md).

## Site requirements (the project brief)

1. Connect all the pages with a navigation bar.
2. Add a video with a NEWS CHANNEL heading in the centre.
3. Add a link to the sign-up page.
4. Create a login link that opens the form as a modal.
5. Build a weather page with forecast information (design idea: <https://www.cp24.com/weather>).
6. Use the website's primary and secondary colours.
7. Use proper padding and margin. You can use Bootstrap or plain CSS; try Bootstrap first.
8. Choose 1 to 5 fonts from <https://kinsta.com/blog/best-google-fonts/>.
9. Bootstrap 5 examples: <https://getbootstrap.com/docs/5.0/examples/>

## Useful links

- MDN Web Docs: <https://developer.mozilla.org/en-US/>
- W3Schools: <https://www.w3schools.com/>
- Bootstrap 5: <https://getbootstrap.com/docs/5.0/getting-started/introduction/>
- Bootstrap icons: <https://icons.getbootstrap.com/>
- A guide to Flexbox: <https://css-tricks.com/snippets/css/a-guide-to-flexbox/>
- Placeholder images: <https://placehold.jp/en.html> · Dummy text: <https://loremipsum.io/>

## Credits

This course was written and taught by **Shaji Creative Labs** ([ShajiHub](https://github.com/ShajiHub)) for the Coding for Future program. The class materials, examples, practice programs, project brief and the NB News website design are Shaji Creative Labs' own work from teaching several cohorts.

Claude (an AI assistant from Anthropic) helped organise these materials into this repository: grouping the class files into modules and lessons, writing lesson outlines that point to Shaji Creative Labs' examples, and fixing and extending the website code for each module. All the teaching content comes from Shaji Creative Labs.
