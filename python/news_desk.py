# news_desk.py - the NB News desk (module 4, day 20)
# A menu program, like the to-do list from class (Nov 2024 day 20), that manages
# the stories on the NB News home page. It reads and writes site/js/news-data.js,
# so the stories you add here appear as cards on the website.
#
# Run it from the repository folder:   python python/news_desk.py

import json   # predefined module: turns Python lists and dictionaries into JSON text and back
import os     # predefined module: builds file paths that work on Windows, Mac and Linux

# the data file sits in site/js/, one folder up from this script
DATA_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site", "js", "news-data.js")
CATEGORIES = ["World", "Sports", "Entertainment", "Lifestyle"]
IMAGES = ["assets/bk/newsBG.jpg", "assets/bk/sBkg.jpg"]


def load_stories():
    """Read the stories array out of news-data.js."""
    with open(DATA_FILE, encoding="utf-8") as file:
        text = file.read()
    # the array is everything from the first [ to the last ]
    start = text.index("[")
    end = text.rindex("]") + 1
    return json.loads(text[start:end]), text[:text.index("const stories")]


def save_stories(stories, header):
    """Write the stories back to news-data.js, keeping the comments at the top."""
    with open(DATA_FILE, "w", encoding="utf-8") as file:
        file.write(header + "const stories = " + json.dumps(stories, indent=4) + ";\n")


def show_stories(stories):
    if len(stories) == 0:
        print("There are no stories yet.")
        return
    for number, story in enumerate(stories, start=1):
        print(f"{number}. [{story['category']}] {story['title']}")


def ask_category():
    while True:
        print("Categories:", ", ".join(CATEGORIES))
        category = input("Category: ").strip().title()
        if category in CATEGORIES:
            return category
        print("Please choose one of the categories.")


def add_story(stories):
    category = ask_category()
    title = input("Headline: ").strip()
    summary = input("One-line summary: ").strip()
    if title == "":
        print("A story needs a headline. Nothing was added.")
        return
    image = IMAGES[len(stories) % len(IMAGES)]   # take turns between the two photos
    stories.append({"category": category, "title": title, "summary": summary, "image": image})
    print(f'Added "{title}".')


def remove_story(stories):
    show_stories(stories)
    choice = input("Number of the story to remove: ")
    try:
        index = int(choice) - 1
        if index < 0:
            raise IndexError
        removed = stories.pop(index)
        print(f'Removed "{removed["title"]}".')
    except (ValueError, IndexError):
        print(f"{choice} is not a story number.")


def main():
    stories, header = load_stories()
    changed = False

    while True:
        print("\nNB News desk")
        print("1. View stories")
        print("2. Add a story")
        print("3. Remove a story")
        print("4. Save and exit")
        print("5. Exit without saving")
        choice = input("\nChoose an option: ").strip()

        if choice == "1":
            show_stories(stories)
        elif choice == "2":
            add_story(stories)
            changed = True
        elif choice == "3":
            remove_story(stories)
            changed = True
        elif choice == "4":
            if changed:
                save_stories(stories, header)
                print("Saved. Refresh the home page to see the cards.")
            break
        elif choice == "5":
            print("Nothing was saved.")
            break
        else:
            print("Please choose 1, 2, 3, 4 or 5.")


# only run the menu when this file is run, not when it is imported (see namemain.py from class)
if __name__ == "__main__":
    main()
