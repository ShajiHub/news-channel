# Lesson 3: Models, migrations and the admin

## Goal
Store the news stories in a database and manage them in the admin.

## Topics
- From module 5: a model is the `CREATE TABLE` you wrote by hand, and Django writes the SQL for you
- A model is a table: each attribute is a column (`CharField`, `TextField`, `EmailField`, `DateTimeField`)
- `python manage.py makemigrations` then `python manage.py migrate`
- The admin: `python manage.py createsuperuser`, then register the model in `admin.py`
- Reading data in a view: `Story.objects.all()`, and showing it with `{% for story in stories %}`
- `db.sqlite3` is your local database. It is in `.gitignore`, so each person runs `migrate` to make their own.

## Class examples
- [`day17/pyProject/test_app/models.py`](../../class-materials/week1/django-project/day17/pyProject/test_app/models.py) and [`day19/pyProject/test_app/admin.py`](../../class-materials/week1/django-project/day19/pyProject/test_app/admin.py)
- [`bikeWebsiteProj/bw/models.py`](../../class-materials/module-06-django/bikeWebsiteProj/bw/models.py): bikes with a price, category and image

## Build it into NB News
1. In `news/models.py` make a `Story` model with `category` (with choices), `title`, `summary`, `image` and `created_at`.
2. Run the migrations and register `Story` in the admin.
3. In the home view, pass `Story.objects.all()` to the template, and build the cards with a `{% for %}` loop. This replaces `news-data.js` from module 3.
4. Add a story in the admin and refresh the home page.

The project also has a migration that adds the four starter stories: [`0002_starter_stories.py`](../../django-site/news/migrations/0002_starter_stories.py). Compare with [`models.py`](../../django-site/news/models.py), [`admin.py`](../../django-site/news/admin.py) and [`home.html`](../../django-site/news/templates/news/home.html).
