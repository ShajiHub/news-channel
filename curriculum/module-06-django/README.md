# Module 6: Django (or Flask)

In this module NB News becomes a real web application. Python serves the pages, stories come from a database, the contact form saves messages, and visitors can sign up and log in.

The lessons follow the May 2024 class build in [`class-materials/week1/django-project/`](../../class-materials/week1/django-project/) (days 16 to 19), and its step-by-step notes in [`day19/pyProject/info.txt`](../../class-materials/week1/django-project/day19/pyProject/info.txt). More class projects are in [`class-materials/module-06-django/`](../../class-materials/module-06-django/): the 2023 cohorts' projects, `firstproject` (update, enroll and messages pages), and `bikeWebsiteProj` (a shop with sign-up, login, profile and cart). The finished NB News Django site is in [`django-site/`](../../django-site/).

| Lesson | Topic | NB News step |
|---|---|---|
| 1 | [Install Django, projects, apps and URLs](lesson1-setup-urls.md) | `nbnews` project and `news` app saying "Hello" |
| 2 | [Templates and static files](lesson2-templates-static.md) | All five pages in Django, sharing `layout.html` |
| 3 | [Models, migrations and the admin](lesson3-models-admin.md) | Stories in the database, added in the admin |
| 4 | [Forms and saving data](lesson4-forms.md) | The contact form saves messages |
| 5 | [Sign-up, login and logout](lesson5-accounts.md) | Accounts, the login modal and "Hi, Ann" |

**Flask instead of Django:** the 2025 cohorts used Flask. Start with the [Flask bonus lesson](../module-04-python/bonus-flask.md) and the [Mar 2025 Flask demo](../../class-materials/module-04-python/flask-demo/2025-03-mar-day18-flask/). Flask is smaller; lessons 1 and 2 map across directly (routes, templates, static), while lessons 3 to 5 need extra packages in Flask that Django has built in.

**Final project checkpoint:** a visitor can read the news, check the weather, send a message and create an account, and you can add stories and read messages in the admin, without touching any HTML.
