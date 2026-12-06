from django.urls import path
from testapp import views

urlpatterns = [
    path("", views.home, name="home"),
  
    path('about',views.about, name = 'about'),
    path('contact',views.contact, name = 'contact'),
    path('gallery',views.gallery, name = 'gallery'),
    path('enroll',views.enroll, name = 'enroll'),
    path('update_contact',views.update_contact, name = 'update_contact'),
    
]
