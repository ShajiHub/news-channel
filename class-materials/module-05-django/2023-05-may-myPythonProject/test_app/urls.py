from django.urls import path
from test_app import views

urlpatterns = [
    path("", views.home, name="home"),

    path('gallery', views.gallery, name = 'gallery'),
]
