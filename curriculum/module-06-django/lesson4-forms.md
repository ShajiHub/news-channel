# Lesson 4: Forms and saving data

## Goal
Take what a visitor types, check it on the server, and save it.

## Topics
- `forms.py`: `forms.Form` with fields, or `forms.ModelForm` made from a model
- GET shows the form; POST sends it: `if request.method == "POST":`
- `form.is_valid()` and `form.cleaned_data`; errors shown next to each field
- `{% csrf_token %}` in every POST form
- Saving: `ContactMessage(...).save()`, or `form.save()` for a ModelForm
- After saving, redirect and show a message with `messages.success`, so refreshing does not send the form twice

## Class examples
- [`day19/pyProject/test_app/forms.py`](../../class-materials/week1/django-project/day19/pyProject/test_app/forms.py) and [`views.py`](../../class-materials/week1/django-project/day19/pyProject/test_app/views.py)
- [`firstproject/.../testapp/views.py`](../../class-materials/module-06-django/firstproject/firstproject/testapp/views.py): contact, enroll and update forms
- [`bikeWebsiteProj/bw/forms.py`](../../class-materials/module-06-django/bikeWebsiteProj/bw/forms.py)

## Exercise: find the bug
The day 19 contact view crashes when the form is sent. Compare the field names in `forms.py` (`contact_fname`, ...) with the names the view reads from `cleaned_data` (`user_fname`, ...). Then find the second problem: what does the view return when the form is **not** valid?

## Build it into NB News
1. Add a `ContactMessage` model and run the migrations.
2. In `forms.py` make `ContactForm` as a `ModelForm` with the five fields and friendly labels.
3. In the contact view: on a valid POST, `form.save()`, add a success message and redirect; otherwise show the form with its errors.
4. Show the messages in `layout.html` and register `ContactMessage` in the admin.

Compare with [`forms.py`](../../django-site/news/forms.py), [`views.py`](../../django-site/news/views.py) and [`contact.html`](../../django-site/news/templates/news/contact.html).
