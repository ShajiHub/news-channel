from django.contrib.auth.models import User
from django.test import TestCase
from django.urls import reverse

from .models import ContactMessage, Story

# Run with:  python manage.py test
# Each test starts with a fresh, empty test database (plus the starter stories).


class PageTests(TestCase):
    def test_every_page_loads(self):
        for name in ["home", "weather", "gallery", "contact", "signup", "login"]:
            response = self.client.get(reverse(name))
            self.assertEqual(response.status_code, 200, name)

    def test_home_shows_stories_from_the_database(self):
        Story.objects.create(category="Sports", title="A brand new story", summary="Test")
        response = self.client.get(reverse("home"))
        self.assertContains(response, "A brand new story")
        self.assertContains(response, "Leaders meet to talk about clean water")


class ContactTests(TestCase):
    def test_valid_message_is_saved(self):
        response = self.client.post(reverse("contact"), {
            "first_name": "Ann", "last_name": "Lee", "email": "ann@example.com",
            "subject": "Hello", "message": "Great site!",
        }, follow=True)
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertContains(response, "Thanks for contacting us")

    def test_missing_email_is_not_saved(self):
        response = self.client.post(reverse("contact"), {
            "first_name": "Ann", "last_name": "Lee", "email": "", "message": "Hi",
        })
        self.assertEqual(ContactMessage.objects.count(), 0)
        self.assertContains(response, "This field is required")


class SignupAndLoginTests(TestCase):
    good = {"first_name": "Ann", "last_name": "Lee", "email": "Ann@Example.com", "password": "Secret#123"}

    def test_signup_creates_user_with_hashed_password(self):
        response = self.client.post(reverse("signup"), self.good, follow=True)
        user = User.objects.get(username="ann@example.com")
        self.assertNotEqual(user.password, "Secret#123")   # stored hashed, not as plain text
        self.assertTrue(user.check_password("Secret#123"))
        self.assertContains(response, "Hi, Ann")

    def test_weak_password_is_refused(self):
        response = self.client.post(reverse("signup"), {**self.good, "password": "abc"})
        self.assertFalse(User.objects.exists())
        self.assertContains(response, "Password needs")

    def test_same_email_twice_is_refused(self):
        self.client.post(reverse("signup"), self.good)
        self.client.post(reverse("logout"))
        response = self.client.post(reverse("signup"), self.good)
        self.assertEqual(User.objects.count(), 1)
        self.assertContains(response, "already exists")

    def test_login_and_logout(self):
        User.objects.create_user("ann@example.com", "ann@example.com", "Secret#123", first_name="Ann")
        response = self.client.post(reverse("login"), {"username": "ann@example.com", "password": "Secret#123"}, follow=True)
        self.assertContains(response, "Hi, Ann")
        response = self.client.post(reverse("logout"), follow=True)
        self.assertContains(response, "LOGIN")

    def test_wrong_password_shows_error(self):
        User.objects.create_user("ann@example.com", "ann@example.com", "Secret#123")
        response = self.client.post(reverse("login"), {"username": "ann@example.com", "password": "nope"})
        self.assertContains(response, "did not match")
