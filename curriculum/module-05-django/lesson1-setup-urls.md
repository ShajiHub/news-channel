# Lesson 1: Install Django, projects, apps and URLs

## Goal
Install Django, create a project and an app, and show a page.

## Topics
- What Django is: a Python framework with ready-made CRUD (create, read, update, delete), admin and forms
- pip, the package manager: `python -m pip install --upgrade pip`, `python -m pip install django`
- A virtual environment (`python -m venv venv`) so each project has its own packages
- `django-admin startproject nbnews .` and `python manage.py startapp news`
- Adding the app to `INSTALLED_APPS` in `settings.py`
- `python manage.py runserver` (and a different port: `runserver 5000`); Ctrl+C to stop
- A view returns a response; `urls.py` connects an address to a view; `include()` joins the app's URLs to the project

## Class examples
- Notes: [`day16/pyProject/info.txt`](../../class-materials/week1/django-project/day16/pyProject/info.txt) and the commands in [`day17/pyProject/commands_used.txt`](../../class-materials/week1/django-project/day17/pyProject/commands_used.txt)
- [`day16/pyProject`](../../class-materials/week1/django-project/day16/pyProject/): a new project; [`day17/pyProject/test_app`](../../class-materials/week1/django-project/day17/pyProject/test_app/): the first app, [`views.py`](../../class-materials/week1/django-project/day17/pyProject/test_app/views.py) and [`urls.py`](../../class-materials/week1/django-project/day17/pyProject/test_app/urls.py)

## Build it into NB News
1. In a new folder `django-site`, create the `nbnews` project and the `news` app, and add `"news"` to `INSTALLED_APPS`.
2. In `news/views.py`: `def home(request): return HttpResponse("Hello, NB News!")`
3. Create `news/urls.py` with `path("", views.home, name="home")`, and include it in `nbnews/urls.py`.
4. Run the server and open <http://127.0.0.1:8000>.

Compare with [`nbnews/urls.py`](../../django-site/nbnews/urls.py) and [`news/urls.py`](../../django-site/news/urls.py).
