from django.contrib import messages
from django.contrib.auth import login
from django.contrib.auth.models import User
from django.shortcuts import redirect, render

from .forms import ContactForm, SignupForm
from .models import Story

# Each view gets a request and returns a page (module 6, lesson 1).


def home(request):
    # the stories now come from the database instead of news-data.js (lesson 3)
    stories = Story.objects.all()[:8]
    return render(request, "news/home.html", {"stories": stories})


def weather(request):
    return render(request, "news/weather.html")


def gallery(request):
    return render(request, "news/gallery.html")


def contact(request):
    # lesson 4: GET shows an empty form, POST checks it and saves it
    if request.method == "POST":
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()   # one line saves a ContactMessage, because it is a ModelForm
            messages.success(request, "Thanks for contacting us. We will reach you soon!")
            return redirect("contact")   # redirect so refreshing the page does not send it twice
    else:
        form = ContactForm()
    return render(request, "news/contact.html", {"form": form})


def signup(request):
    # lesson 5: create a Django user. Django stores the password hashed, never as plain text.
    if request.method == "POST":
        form = SignupForm(request.POST)
        if form.is_valid():
            data = form.cleaned_data
            user = User.objects.create_user(
                username=data["email"],      # people log in with their email
                email=data["email"],
                password=data["password"],
                first_name=data["first_name"],
                last_name=data["last_name"],
            )
            login(request, user)
            messages.success(request, f"Welcome to NB News, {user.first_name}!")
            return redirect("home")
    else:
        form = SignupForm()
    return render(request, "news/signup.html", {"form": form})
