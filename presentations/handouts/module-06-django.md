# Module 6: Django (or Flask)

**Learner handout · 5 lessons · NB News course**  
Shaji Creative Labs, Coding for Future program

In this module NB News becomes a real web application. Python serves the pages, stories come from a database, the contact form saves messages, and visitors can sign up and log in.

**How to use this handout:** follow each lesson in your own `django-site` folder, then compare with the finished project in [`django-site/`](../../django-site/). Answers are at the end. Lessons: [`curriculum/module-06-django`](../../curriculum/module-06-django/).

---

## Lesson 1: Install Django, projects, apps and URLs

Django is a Python framework with ready-made CRUD (create, read, update, delete), an admin site and forms.

```
python -m venv venv                       # a virtual environment: this project's own packages
venv\Scripts\activate                     # Windows   (Mac or Linux: source venv/bin/activate)
python -m pip install django
django-admin startproject nbnews .        # the project: settings and main urls
python manage.py startapp news            # the app: our pages
python manage.py runserver                # http://127.0.0.1:8000  (Ctrl+C stops it)
```

Add `"news"` to `INSTALLED_APPS` in `nbnews/settings.py`.

A **view** receives a request and returns a response. **URLs** connect an address to a view.

```python
# news/views.py
from django.http import HttpResponse

def home(request):
    return HttpResponse("Hello, NB News!")

# news/urls.py
from django.urls import path
from . import views
urlpatterns = [path("", views.home, name="home")]

# nbnews/urls.py
from django.urls import include, path
urlpatterns = [path("", include("news.urls"))]
```

## Lesson 2: Templates and static files

Instead of copying the nav bar and footer onto five pages, put them in **one layout**:

```html
<!-- news/templates/layout.html -->
{% load static %}
<link rel="stylesheet" href="{% static 'css/style.css' %}">
<a href="{% url 'contact' %}">CONTACT</a>
{% block content %}{% endblock %}
```

```html
<!-- news/templates/news/home.html -->
{% extends "layout.html" %}
{% block content %}
  <p class="siteName">NB News</p>
{% endblock %}
```

- `render(request, "news/home.html")` sends a template back.
- CSS, JavaScript and images go in `news/static/`; build their paths with `{% static %}`.
- Links use `{% url 'name' %}`, so they keep working if an address changes.
- **Watch out:** an HTML comment does not stop Django. `{% static %}` inside `<!-- -->` still runs.

## Lesson 3: Models, migrations and the admin

A **model** is a table (module 5). Each attribute is a column.

```python
class Story(models.Model):
    category = models.CharField(max_length=20, choices=CATEGORIES)
    title = models.CharField(max_length=200)
    summary = models.CharField(max_length=500)
    created_at = models.DateTimeField(auto_now_add=True)
```

```
python manage.py makemigrations     # writes the SQL to create or change the table
python manage.py migrate            # runs it on db.sqlite3
python manage.py createsuperuser    # an account for /admin
```

Register the model in `admin.py` (`@admin.register(Story)`) and you can add stories at <http://127.0.0.1:8000/admin>.

In the view, read from the database and loop in the template:

```python
def home(request):
    stories = Story.objects.all()[:8]
    return render(request, "news/home.html", {"stories": stories})
```

```html
{% for story in stories %}
  <h5>{{ story.category }}</h5>
  <p>{{ story.title }}</p>
{% endfor %}
```

`db.sqlite3` is listed in `.gitignore`: each person runs `migrate` to make their own.

## Lesson 4: Forms and saving data

```python
class ContactForm(forms.ModelForm):          # a form built from the model
    class Meta:
        model = ContactMessage
        fields = ["first_name", "last_name", "email", "subject", "message"]

def contact(request):
    if request.method == "POST":             # the form was sent
        form = ContactForm(request.POST)
        if form.is_valid():                  # check on the server
            form.save()                      # INSERT INTO ...
            messages.success(request, "Thanks for contacting us. We will reach you soon!")
            return redirect("contact")       # so a refresh does not send it twice
    else:
        form = ContactForm()                 # GET: show an empty form
    return render(request, "news/contact.html", {"form": form})
```

Every POST form needs `{% csrf_token %}` inside it. It protects visitors from other websites sending forms in their name.

## Lesson 5: Sign-up, login and logout

- **Never store a password as plain text.** `User.objects.create_user(...)` stores a **hash**; Django compares hashes when someone logs in.
- Sign-up: check the form (`clean_email` stops two accounts with one email; `clean_password` uses the same rules as `signup.js`), then `create_user`, `login(request, user)` and redirect home.
- Login and logout: Django's own `LoginView` and `LogoutView`, with `LOGIN_REDIRECT_URL = "home"` in settings. Log out with a POST form.
- In templates:

```html
{% if user.is_authenticated %}
  Hi, {{ user.first_name }}
{% else %}
  <a href="{% url 'signup' %}">SIGN UP</a>
{% endif %}
```

Run the tests with `python manage.py test`.

## Flask instead of Django

Lessons 1 and 2 map straight across (routes, `render_template`, `templates/`, `static/`). Lessons 3 to 5 need extra packages in Flask (a database layer, forms, logins) that Django has built in. Start with the Flask bonus in module 4.

---

## Common mistakes

- Running commands outside the virtual environment ("No module named django").
- Adding a model and forgetting `makemigrations` and `migrate` ("no such table").
- Forgetting `{% load static %}` or `{% csrf_token %}`.
- A view that returns nothing when a form is not valid.

## Exercises

1. What is the difference between a project and an app?
2. Which two commands turn a new model into a table?
3. Write the path that shows `views.weather` at `/weather/` with the name `weather`.
4. Write the template line that links to the contact page by its name.
5. Write the view line that gets the four newest stories (the model orders newest first).
6. **Find the bug** (the class day 19 contact view): the form fields are named `contact_fname` and so on, but the view reads `form.cleaned_data["user_fname"]`. What happens, and how do you fix it? What else is wrong if the view returns nothing when the form is not valid?
7. Why do we redirect after saving the contact form?
8. Why is `bikeWebsiteProj`'s way of saving passwords unsafe, and what does Django do instead?
9. The server already checks the sign-up form. Why keep the checks in `signup.js` too?

## Answers

1. A project (`nbnews`) holds the settings and main URLs for the whole site. An app (`news`) is one part of it, with its own models, views, templates and URLs. A project can have many apps.
2. `python manage.py makemigrations`, then `python manage.py migrate`.
3. `path("weather/", views.weather, name="weather"),`
4. `<a href="{% url 'contact' %}">CONTACT</a>`
5. `stories = Story.objects.all()[:4]`
6. `cleaned_data` has no key `user_fname`, so the view crashes with a `KeyError`. Use the real field names (`contact_fname`, ...). When the form is not valid the view returns `None`, which Django reports as an error ("didn't return an HttpResponse object"); it must always end by rendering the page with the form and its errors.
7. If the page that answered the POST is refreshed, the browser sends the form again and saves a second copy. A redirect makes the browser load the page with a fresh GET.
8. It saves passwords as plain text in its own table, so anyone who sees the database sees every password. Django's `User` model stores only a one-way hash and compares hashes at login.
9. JavaScript gives instant messages while the user types. The server check is the one that protects the data, because JavaScript can be switched off or skipped.

## Final project checkpoint

- [ ] A visitor can read the news and check the weather.
- [ ] A visitor can send a message and create an account.
- [ ] I can add stories and read messages in the admin, without touching any HTML.
- [ ] `python manage.py test` passes.
