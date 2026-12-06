from django.db import models

# Create your models here.
class ContactModel(models.Model):
    db_contact_firstname = models.CharField(max_length=50)
    db_contact_lastname = models.CharField(max_length=50)
    db_contact_email = models.CharField(max_length=100)
    db_contact_sub = models.CharField(max_length=100)
    db_contact_msg = models.CharField(max_length=100)
    def __str__(self):
        return self.db_contact_firstname + " " + self.db_contact_lastname


class ClientModel(models.Model):
    db_client_eligible = models.CharField(max_length=50)
    db_client_firstname = models.CharField(max_length=50)
    db_client_lastname = models.CharField(max_length=50)
    db_client_email = models.CharField(max_length=100)
    db_client_phone = models.CharField(max_length=100)
    db_client_consent = models.CharField(max_length=100)
    def __str__(self):
        return self.db_client_firstname + " " + self.db_client_lastname