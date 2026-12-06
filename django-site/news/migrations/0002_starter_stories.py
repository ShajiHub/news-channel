# Adds the four starter stories from site/js/news-data.js, so the home page
# is not empty the first time you run the site (module 6, lesson 3).
from django.db import migrations

STARTER_STORIES = [
    ("World", "Leaders meet to talk about clean water",
     "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.", "assets/bk/newsBG.jpg"),
    ("Sports", "Local team wins the city final",
     "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.", "assets/bk/sBkg.jpg"),
    ("Entertainment", "Film festival opens downtown",
     "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.", "assets/bk/newsBG.jpg"),
    ("Lifestyle", "Five easy winter walks in the city",
     "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.", "assets/bk/sBkg.jpg"),
]


def add_stories(apps, schema_editor):
    Story = apps.get_model("news", "Story")
    for category, title, summary, image in STARTER_STORIES:
        Story.objects.create(category=category, title=title, summary=summary, image=image)


def remove_stories(apps, schema_editor):
    Story = apps.get_model("news", "Story")
    Story.objects.filter(title__in=[s[1] for s in STARTER_STORIES]).delete()


class Migration(migrations.Migration):
    dependencies = [("news", "0001_initial")]
    operations = [migrations.RunPython(add_stories, remove_stories)]
