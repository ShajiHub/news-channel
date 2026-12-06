from django.db import models

# Models are the database tables (module 5, lesson 3).
# After changing this file run:  python manage.py makemigrations  then  python manage.py migrate


class Story(models.Model):
    """A news story shown as a card on the home page."""

    CATEGORIES = [
        ("World", "World"),
        ("Sports", "Sports"),
        ("Entertainment", "Entertainment"),
        ("Lifestyle", "Lifestyle"),
    ]
    IMAGES = [
        ("assets/bk/newsBG.jpg", "Newspaper and tea"),
        ("assets/bk/sBkg.jpg", "Phone, plant and coffee"),
        ("assets/locations/office1.jpg", "Our office"),
    ]

    category = models.CharField(max_length=20, choices=CATEGORIES)
    title = models.CharField(max_length=200)
    summary = models.CharField(max_length=500)
    image = models.CharField(max_length=100, choices=IMAGES, default="assets/bk/newsBG.jpg")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]          # newest first
        verbose_name_plural = "stories"

    def __str__(self):
        return f"[{self.category}] {self.title}"


class ContactMessage(models.Model):
    """A message sent with the contact form."""

    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    email = models.EmailField()
    subject = models.CharField(max_length=100, blank=True)
    message = models.TextField()
    sent_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-sent_at"]

    def __str__(self):
        return f"{self.first_name} {self.last_name}: {self.subject}"
