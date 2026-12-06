from django.contrib import admin

from .models import ContactMessage, Story

# Register the models so they appear at /admin (module 5, lesson 3).
# Create a login for the admin with:  python manage.py createsuperuser


@admin.register(Story)
class StoryAdmin(admin.ModelAdmin):
    list_display = ["title", "category", "created_at"]
    list_filter = ["category"]
    search_fields = ["title", "summary"]


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ["first_name", "last_name", "email", "subject", "sent_at"]
    search_fields = ["first_name", "last_name", "email", "subject"]
