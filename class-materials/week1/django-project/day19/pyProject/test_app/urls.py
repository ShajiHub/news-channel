from django.urls import path
from test_app import views

urlpatterns = [
    path("", views.home, name="home"),
    path('contact', views.contact, name = 'contact'),
    path('signup',views.signup, name='signup'),
    
]