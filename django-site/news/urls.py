from django.contrib.auth import views as auth_views
from django.urls import path

from . import views

# Each path connects a web address to a view (module 6, lesson 1).
# The name is what {% url 'name' %} uses in the templates.
urlpatterns = [
    path("", views.home, name="home"),
    path("weather/", views.weather, name="weather"),
    path("gallery/", views.gallery, name="gallery"),
    path("contact/", views.contact, name="contact"),
    path("signup/", views.signup, name="signup"),
    # Django's own login and logout views (lesson 5)
    path("login/", auth_views.LoginView.as_view(), name="login"),
    path("logout/", auth_views.LogoutView.as_view(), name="logout"),
]
