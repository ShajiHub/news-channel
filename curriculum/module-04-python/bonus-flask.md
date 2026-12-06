# Bonus: Flask, your first Python web page

This bonus comes from the Mar 2025 class (day 18), which used Flask before Django.

## Goal
Serve a web page from Python.

## Topics
- A web framework: Python code that answers browser requests
- Flask compared with Django ([notes](../../class-materials/module-04-python/python-lessons/py%20resources/flask%20vs%20django.txt)): Flask is small and you add what you need; Django comes with a database, admin and forms built in
- `pip install flask`, `app = Flask(__name__)`, `@app.route("/")`
- `render_template`, the `templates/` and `static/` folders

## Class example
[`flask-demo/2025-03-mar-day18-flask/`](../../class-materials/module-04-python/flask-demo/2025-03-mar-day18-flask/): [`app.py`](../../class-materials/module-04-python/flask-demo/2025-03-mar-day18-flask/app.py), [`templates/index.html`](../../class-materials/module-04-python/flask-demo/2025-03-mar-day18-flask/templates/index.html) and the setup steps in [`structure.txt`](../../class-materials/module-04-python/flask-demo/2025-03-mar-day18-flask/structure.txt).

Run it from that folder with `flask --app app run` and open <http://127.0.0.1:5000>.

## Try it with NB News
Copy `site/index.html` into `templates/`, and `site/css`, `site/js` and `site/assets` into `static/`. The page loads but the CSS and images do not. Why? (Hint: in Flask the paths start with `/static/`.) Module 5 solves the same problem in Django with `{% static %}`.
