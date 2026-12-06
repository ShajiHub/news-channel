from django.db import models

# Create your models here.
class contactModel(models.Model):
    db_contact_firstname = models.CharField(max_length=50)
    db_contact_lastname = models.CharField(max_length=50)
    db_contact_email = models.CharField(max_length=100)
    db_contact_sub = models.CharField(max_length=100)
    db_contact_msg = models.CharField(max_length=150)
    def __str__(self):
        return self.db_contact_firstname + " " + self.db_contact_lastname

class loginModel(models.Model):
    db_contact_email = models.CharField(max_length=100)
    db_contact_pwd = models.CharField(max_length=100)
  
    def __str__(self):
        return self.db_contact_firstname + " " + self.db_contact_lastname