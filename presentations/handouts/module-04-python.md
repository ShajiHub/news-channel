# Module 4: Python

**Learner handout · Days 17 to 20 · NB News course**  
Shaji Creative Labs, Coding for Future program

Python runs on your computer instead of in the browser. In this module you learn the basics and write two programs for NB News: a readers' poll, and a news desk that adds stories to the website.

**How to use this handout:** run every example yourself with `python file.py` or the Run button in VS Code. Answers are at the end. Lessons and class files: [`curriculum/module-04-python`](../../curriculum/module-04-python/).

**Setup:** install Python from <https://www.python.org/downloads/> (on Windows, tick **Add python.exe to PATH**) and the VS Code Python extension. Check with `python --version`.

---

## Day 17: Variables and print

| | JavaScript | Python |
|---|---|---|
| Variable | `let name = "Raj";` | `name = "Raj"` |
| Names | camelCase | snake_case (classes use PascalCase) |
| Text with values | `` `Hello ${name}` `` | `f"Hello {name}"` |
| Blocks | `{ }` | indentation (4 spaces) |
| Print | `console.log()` | `print()` |

- Types: `str`, `int`, `float`, `bool` (`True`, `False`). Check with `type()`.
- Ways to print: `print("Hello", name)`, `print("Hello " + name)`, `print(f"Hello {name}")`, `print("Hello {}".format(name))`.
- `input()` **always** gives a string. Convert with `int()` or `float()`.

**NB News banner** (`python/banner.py`):

```python
name = input("Reporter's name: ")
print("=" * 30)
print("          NB NEWS")
print("=" * 30)
print(f"Welcome to the news desk, {name}!")
```

## Day 18: If, while and dictionaries

```python
if mark >= 80:
    print("A")
elif mark >= 65:
    print("B")
else:
    print("Keep practising")
```

- Logic words: `and`, `or`, `not`.
- `while` repeats while a condition is true. `while True:` repeats forever until `break`. `continue` skips to the next round.
- A **list** `["World", "Sports"]` keeps items in order. A **dictionary** `{"World": 0, "Sports": 0}` maps keys to values.

From class, the voting system (Jan 2025, `voting-system.py`):

```python
candidates = {"Alice": 0, "Bob": 0, "Chen": 0, "Dana": 0, "Eli": 0, "Farah": 0}
while True:
    voter_name = input("Enter candidate name or type exit when voter is done: ")
    if voter_name == "exit":
        break
    elif voter_name in candidates:
        candidates[voter_name] += 1
    else:
        print("Enter the right candidate")

candidate_won = max(candidates, key=candidates.get)
print(f"The candidate who won is {candidate_won}")
```

`max(candidates, key=candidates.get)` compares the **values** (votes) and returns the **key** (name) with the most.

**NB News:** `python/readers_poll.py` is the same program with the four news sections as candidates. `.title()` turns `sports` into `Sports` so lower-case votes still count.

## Day 19: For loops, functions and scope

```python
for i in range(1, 11):          # 1 to 10; the end number is not included
    print(f"7 x {i} = {7 * i}")

for number, story in enumerate(stories, start=1):
    print(f"{number}. [{story['category']}] {story['title']}")
```

```python
def get_grade(mark, pass_mark=50):     # pass_mark has a default value
    if mark >= pass_mark:
        return "Pass"
    return "Fail"
```

- A variable made inside a function is **local**: it does not exist outside. A variable made outside is **global**. To change a global inside a function you need `global name` (better: return a value instead).

## Day 20: Modules, errors, files and the news desk

- **Modules:** `import math`, `import random`, `import os`, `import json`, or your own file (`import sampledata`). Code under `if __name__ == "__main__":` runs only when the file is run directly, not when it is imported.
- **Errors:** wrap risky code in `try` / `except`.

```python
try:
    choice = int(input("Story number: "))
    story = stories[choice - 1]
except ValueError:
    print("Please type a number.")
except IndexError:
    print("There is no story with that number.")
```

- **Files:** `with open("todo.txt", "a") as file: file.write("Buy milk\n")` (`"r"` read, `"w"` write over, `"a"` add to the end). `with` closes the file for you.
- `json.dumps(stories)` turns a list of dictionaries into text; `json.loads(text)` turns it back.
- `pip install requests` adds extra packages.

**NB News news desk** (`python/news_desk.py`): a menu (1 View, 2 Add, 3 Remove, 4 Save and exit, 5 Exit without saving) that reads the stories from `site/js/news-data.js` with `json` and writes them back. Add a story, save, refresh the home page: a new card appears.

## Bonus: Flask

```python
from flask import Flask, render_template
app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")
```

Run with `flask --app app run` and open <http://127.0.0.1:5000>. Pages go in `templates/`, CSS and images in `static/` (paths start with `/static/`).

---

## Common mistakes

- Mixing tabs and spaces, or forgetting the `:` after `if`, `for`, `while` and `def`.
- `input()` gives a string: `"5" + 1` is an error. Use `int(input(...))`.
- `range(1, 10)` stops at 9.
- Committing an API key to GitHub. Keep keys out of your code.

## Exercises

1. Ask for a temperature in Celsius and print it in Fahrenheit (F = C × 9 / 5 + 32) with an f-string.
2. Write a `while` loop that keeps asking for a password until the user types `nbnews`.
3. Make a dictionary of three sections with 0 votes each, add one vote to `"Sports"`, and print the dictionary.
4. Print the 5 times table from 5 × 1 to 5 × 12 with a `for` loop.
5. Write `get_grade(mark)` returning `"A"` (80+), `"B"` (65+), `"C"` (50+) or `"Fail"`.
6. What does this print, and why?
   ```python
   count = 0
   def add():
       count = 5
   add()
   print(count)
   ```
7. Ask for a number with `int(input())`. What happens if the user types `ten`? Fix it with `try` / `except`.
8. Write code that appends a line to `notes.txt`.
9. What does `if __name__ == "__main__":` do?

## Answers

1.
   ```python
   c = float(input("Celsius: "))
   print(f"{c} C is {c * 9 / 5 + 32} F")
   ```
2.
   ```python
   while True:
       if input("Password: ") == "nbnews":
           print("Welcome!")
           break
       print("Try again.")
   ```
3.
   ```python
   votes = {"World": 0, "Sports": 0, "Lifestyle": 0}
   votes["Sports"] += 1
   print(votes)    # {'World': 0, 'Sports': 1, 'Lifestyle': 0}
   ```
4.
   ```python
   for i in range(1, 13):
       print(f"5 x {i} = {5 * i}")
   ```
5.
   ```python
   def get_grade(mark):
       if mark >= 80:
           return "A"
       elif mark >= 65:
           return "B"
       elif mark >= 50:
           return "C"
       return "Fail"
   ```
6. `0`. The `count = 5` inside the function makes a new **local** variable; the global `count` does not change.
7. It crashes with `ValueError`.
   ```python
   try:
       n = int(input("Number: "))
   except ValueError:
       print("Please type digits, like 10.")
   ```
8.
   ```python
   with open("notes.txt", "a") as file:
       file.write("A new note\n")
   ```
9. The code under it runs only when the file is run directly (`python file.py`), not when another file imports it as a module.

## Check yourself

- [ ] I can run a Python file and use variables, input and f-strings.
- [ ] I can use if / elif / else, while with break, and for with range and enumerate.
- [ ] I can write functions with parameters and return values.
- [ ] I can use lists, dictionaries, modules, try / except and files.
- [ ] My readers' poll works, and my news desk adds a card to the home page.
