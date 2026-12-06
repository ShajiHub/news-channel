import re

from django import forms
from django.contrib.auth.models import User

from .models import ContactMessage

# Forms check what the user typed on the server (module 6, lesson 4).
# The JavaScript checks from module 3 are still useful, but anyone can switch
# JavaScript off, so the server must check again.


class ContactForm(forms.ModelForm):
    """A form made from the ContactMessage model: Django writes the fields for us."""

    class Meta:
        model = ContactMessage
        fields = ["first_name", "last_name", "email", "subject", "message"]
        labels = {
            "first_name": "Enter your First name",
            "last_name": "Enter your Last name",
            "email": "Enter your email",
            "subject": "Enter Subject",
            "message": "Enter your message",
        }
        widgets = {"message": forms.Textarea(attrs={"rows": 6})}


class SignupForm(forms.Form):
    """The sign-up form. Same rules as signup.js in module 3, checked again on the server."""

    # the ids match the ones signup.js looks for, so the live checks still work
    first_name = forms.CharField(max_length=50, label="Enter your First name",
                                 widget=forms.TextInput(attrs={"id": "u_fname"}))
    last_name = forms.CharField(max_length=50, label="Enter your Last name",
                                widget=forms.TextInput(attrs={"id": "u_lname"}))
    email = forms.EmailField(label="Enter your email",
                             widget=forms.EmailInput(attrs={"id": "u_email"}))
    password = forms.CharField(label="Enter your password",
                               widget=forms.PasswordInput(attrs={"id": "u_pwd"}))

    def clean_email(self):
        email = self.cleaned_data["email"].lower()
        if User.objects.filter(username=email).exists():
            raise forms.ValidationError("An account with this email already exists.")
        return email

    def clean_password(self):
        pwd = self.cleaned_data["password"]
        problems = []
        if len(pwd) < 8:
            problems.append("at least 8 characters")
        if not re.search(r"[A-Z]", pwd):
            problems.append("one uppercase letter")
        if not re.search(r"[a-z]", pwd):
            problems.append("one lowercase letter")
        if not re.search(r"[0-9]", pwd):
            problems.append("one number")
        if not re.search(r"[!@#$%^&*(),.?\":{}|<>]", pwd):
            problems.append("one special character")
        if problems:
            raise forms.ValidationError("Password needs " + ", ".join(problems) + ".")
        return pwd
