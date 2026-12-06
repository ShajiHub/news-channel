# Day 19: For loops, functions and scope

## Goal
Loop over lists, write your own functions, and know where a variable can be used.

## Topics
- `for item in list:` and `for i in range(1, 11):`; `enumerate()` for numbered lists
- Functions with `def`, parameters, default values and `return`
- Local and global variables, and the `global` keyword
- The same loop in Python and JavaScript, side by side
- Grading from user input with if / elif

## Class examples
- Nov 2024: [`day18/6-functions.py`](../../class-materials/module-04-python/class-examples/2024-11-nov/day18/6-functions.py), [`day19/for-loop.py`](../../class-materials/module-04-python/class-examples/2024-11-nov/day19/for-loop.py), [`grading-user-input.py`](../../class-materials/module-04-python/class-examples/2024-11-nov/day19/grading-user-input.py), [`local-global.py`](../../class-materials/module-04-python/class-examples/2024-11-nov/day19/local-global.py)
- Jan 2025: [`day18/3-functions.py`](../../class-materials/module-04-python/class-examples/2025-01-jan/day18/3-functions.py), [`day19/for-loop.py`](../../class-materials/module-04-python/class-examples/2025-01-jan/day19/for-loop.py)
- Mar 2025: [`day17-python/functions.py`](../../class-materials/module-04-python/class-examples/2025-03-mar/day17-python/functions.py), [`day18/for-loop.py`](../../class-materials/module-04-python/class-examples/2025-03-mar/day18/for-loop.py)
- May 2024: [`day16-python/4-function.py`](../../class-materials/week1/day16-python/4-function.py), [`day17-python/global_local.py`](../../class-materials/week1/day17-python/global_local.py), [`day18-python/for-loop.py`](../../class-materials/week1/day18-python/for-loop.py) with [`for-loop.js`](../../class-materials/week1/day18-python/for-loop.js)

## Practice
1. [`multiplication-table.py`](../../class-materials/module-04-python/python-lessons/multiplicationtable.py), [`fibonacci.py`](../../class-materials/week1/day15-python/python-programs/fibonacci.py), [`factorial.py`](../../class-materials/week1/day15-python/python-programs/factorial.py), [`prime.py`](../../class-materials/week1/day15-python/python-programs/prime.py)
2. [`grading.py`](../../class-materials/week1/day15-python/python-programs/grading.py): turn it into a function `get_grade(mark)` that returns the grade.
3. [`palindrome.py`](../../class-materials/week1/day15-python/python-programs/palindrome.py)

## Build it into NB News
Start the news desk in `python/news_desk.py` with three functions and a list of stories (each story is a dictionary with `category`, `title`, `summary`, `image`):
- `show_stories(stories)` prints a numbered list with `enumerate`
- `ask_category()` keeps asking until the answer is one of the four categories
- `add_story(stories)` asks for a headline and summary and appends a new dictionary

Tomorrow you connect it to the website.
