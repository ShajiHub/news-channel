# NB News in Django

The NB News website from [`site/`](../site/), served by Django: the pages share one layout, the news stories come from a database, the contact form saves messages, and visitors can sign up, log in and log out. This is the finished project for [module 6](../curriculum/module-06-django/).

## Run it

From this `django-site` folder:

```
python -m venv venv
venv\Scripts\activate          (Windows)
source venv/bin/activate       (Mac or Linux)
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Open <http://127.0.0.1:8000> for the site and <http://127.0.0.1:8000/admin> for the admin, where you can add stories and read contact messages.

Run the tests with `python manage.py test`.

## What is where

| File | What it does |
|---|---|
| `nbnews/settings.py` | Project settings; `news` is added to `INSTALLED_APPS` |
| `nbnews/urls.py` | Sends `/admin/` to the admin and everything else to the news app |
| `news/urls.py` | One path per page |
| `news/views.py` | One function per page; contact and sign-up handle forms |
| `news/models.py` | The `Story` and `ContactMessage` tables |
| `news/forms.py` | The contact form (made from the model) and the sign-up form |
| `news/admin.py` | Shows the tables in the admin |
| `news/templates/layout.html` | Nav bars, login modal and footer shared by every page |
| `news/templates/news/` | One template per page |
| `news/static/` | CSS, JavaScript and images copied from `site/` |
| `news/migrations/` | Creates the tables and adds four starter stories |
| `news/tests.py` | Tests for the pages, the contact form, sign-up and login |
