# Lesson 5: Sign-up, login and logout

## Goal
Let visitors create an account and log in safely.

## Topics
- Never store passwords as plain text. Django's `User` model stores a hash, and `check_password` compares it.
- `User.objects.create_user(...)` and `login(request, user)`
- Django's own `LoginView` and `LogoutView`, and `LOGIN_REDIRECT_URL` in `settings.py`
- `{% if user.is_authenticated %}` in a template; `{{ user.first_name }}`
- Checking on the server as well as in JavaScript: a `clean_password` method with the same rules as `signup.js`
- Logging out with a POST form

## Class examples
- [`bikeWebsiteProj/bw/views.py`](../../class-materials/module-05-django/bikeWebsiteProj/bw/views.py): sign-up, login, profile and logout using sessions. It saves passwords in its own table as plain text. Compare it with Django's `User` model and talk about why hashing matters.
- [`bikeWebsiteProj/bw/templates/pages`](../../class-materials/module-05-django/bikeWebsiteProj/bw/templates/pages/): login, signup and profile pages

## Build it into NB News
1. `SignupForm` in `forms.py`, with `clean_email` (no two accounts with the same email) and `clean_password`. Give the inputs the ids `signup.js` expects (`u_fname`, ...) so the live checks from module 3 still work.
2. A signup view that creates the user with `create_user`, logs them in and redirects home.
3. Paths for `LoginView` and `LogoutView`, and a `registration/login.html` template.
4. In `layout.html`: "Hi, Ann" and a LOGOUT button for logged-in visitors; SIGN UP and LOGIN for everyone else. Make the login modal a real form that posts to the login view.

Run the tests with `python manage.py test` to check everything still works. Compare with [`views.py`](../../django-site/news/views.py), [`forms.py`](../../django-site/news/forms.py), [`tests.py`](../../django-site/news/tests.py) and [`layout.html`](../../django-site/news/templates/layout.html).
