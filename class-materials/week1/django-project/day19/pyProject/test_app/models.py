from django.db import models

# Create your models here.
class contactModal(models.Model):
    db_contact_fname = models.CharField(max_length=50)
    db_contact_lname = models.CharField(max_length=50)
    db_contact_email = models.CharField(max_length=60)
    db_contact_sub = models.CharField(max_length=50)
    db_contact_msg = models.CharField(max_length=500)
    def __str__(self) -> str:
        return self.db_contact_fname + " " + self.db_contact_lname