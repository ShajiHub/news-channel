# Day 17: Python: setup, variables and print

## Goal
Run a Python file, store values in variables, and print them in different ways.

## Topics
- What Python is: high level, readable, runs on Windows, Mac and Linux, lots of libraries
- What it is used for: web development (Django, Flask), data science, games, cybersecurity, databases
- Running a file: `python first.py`, or the Run button in VS Code
- Variables need no `let` or type: `name = "Raj"`; Python is case sensitive
- Naming: snake_case for variables and functions, PascalCase for classes, camelCase in JavaScript
- Data types: `str`, `int`, `float`, `bool`; `type()`
- Ways to print: commas, `+`, `f"Hello {name}"` (like JavaScript template literals), `.format()`
- `input()` always gives a string; `int()` and `float()` convert it

## Class examples
- Nov 2024: [`day17-python/1-python-intro.py`](../../class-materials/module-04-python/class-examples/2024-11-nov/day17-python/1-python-intro.py), [`day18/5-print-ways.py`](../../class-materials/module-04-python/class-examples/2024-11-nov/day18/5-print-ways.py)
- Jan 2025: [`day18/1-python-intro.py`](../../class-materials/module-04-python/class-examples/2025-01-jan/day18/1-python-intro.py), [`2-python-intro.py`](../../class-materials/module-04-python/class-examples/2025-01-jan/day18/2-python-intro.py), agenda in [`overview.txt`](../../class-materials/module-04-python/class-examples/2025-01-jan/day18/overview.txt), and [`day19/print-kinds.py`](../../class-materials/module-04-python/class-examples/2025-01-jan/day19/print-kinds.py)
- Mar 2025: [`day-16-github-python/1-python-intro.py`](../../class-materials/module-04-python/class-examples/2025-03-mar/day-16-github-python/1-python-intro.py), [`day17-python/print_kinds.py`](../../class-materials/module-04-python/class-examples/2025-03-mar/day17-python/print_kinds.py)
- May 2024: [`day15-python/first.py`](../../class-materials/week1/day15-python/first.py), [`second.py`](../../class-materials/week1/day15-python/second.py), [`day17-python/print-kinds.py`](../../class-materials/week1/day17-python/print-kinds.py)

## Practice
1. [`area-calc.py`](../../class-materials/week1/day15-python/python-programs/area-calc.py), [`temp-converter.py`](../../class-materials/week1/day15-python/python-programs/temp-converter.py) and [`SI-Calc.py`](../../class-materials/week1/day15-python/python-programs/SI-Calc.py)
2. [`compoundinerest.py`](../../class-materials/module-04-python/python-lessons/compoundinerest.py)
3. Compare [`print-javascript.js`](../../class-materials/week1/day17-python/print-javascript.js) with `print-kinds.py`: what is the same, what is different?

## Build it into NB News
Make a folder called `python` in the repository and write `python/banner.py` that asks for a reporter's name and prints:
```
==============================
          NB NEWS
==============================
Welcome to the news desk, Sam!
```
Use an f-string, and `"=" * 30` for the lines.
