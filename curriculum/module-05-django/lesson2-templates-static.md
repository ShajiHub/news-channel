# Lesson 2: Templates and static files

## Goal
Move the NB News pages into Django without copying the nav bar and footer five times.

## Topics
- `news/templates/` and `render(request, "news/home.html")`
- One layout for every page: `layout.html` with `{% block content %}{% endblock %}`, and pages that start with `{% extends "layout.html" %}`
- `news/static/` for CSS, JavaScript and images; `{% load static %}` and `{% static 'css/style.css' %}`
- Links with `{% url 'contact' %}` instead of `contact.html`
- `{% if %}` in a template, for example to highlight the current page

## Class examples
- [`day18/pyProject/test_app/templates`](../../class-materials/week1/django-project/day18/pyProject/test_app/templates/) and [`day19/.../templates/layout.html`](../../class-materials/week1/django-project/day19/pyProject/test_app/templates/layout.html): NB News split into a layout and pages
- [`day18/pyProject/test_app/static`](../../class-materials/week1/django-project/day18/pyProject/test_app/static/): the CSS and JavaScript moved over
- The 2023 projects use the same pattern, for example [`2023-07-jul-myProject/test_app/templates`](../../class-materials/module-05-django/2023-07-jul-myProject/test_app/templates/)

## Build it into NB News
1. Copy `site/css`, `site/js` and `site/assets` into `news/static/`.
2. Make `layout.html` from the top and bottom of `site/index.html` (head, two nav bars, footer, scripts). Change every link to `{% url %}` and every file to `{% static %}`.
3. Make `home.html`, `weather.html`, `gallery.html`, `contact.html` and `signup.html` from the `<main>` of each page.
4. Add a view and a path for each page.

**Watch out:** an HTML comment does not stop Django. Writing `{% static %}` inside `<!-- -->` is still read as a tag, and breaks the page.

Compare with [`layout.html`](../../django-site/news/templates/layout.html) and [`news/templates/news/`](../../django-site/news/templates/news/).
