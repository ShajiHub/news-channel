# Day 20: Modules and a menu program

## Goal
Use modules, handle errors, and build a menu program that changes the NB News website.

## Topics
- Predefined modules: `import math`, `random`, `os`, `json`
- Your own module: `import sampledata` from a file in the same folder
- `if __name__ == "__main__":` (a file run as a script compared with imported as a module)
- `try` / `except` for bad input (`ValueError`, `IndexError`)
- Reading and writing files with `with open(...)`
- `pip install` for extra packages (numpy, matplotlib, pywhatkit)
- A menu program: `while True`, a numbered menu, one function per option

## Class examples
- Nov 2024: [`day19/user-defined-module/connect-module.py`](../../class-materials/module-04-python/class-examples/2024-11-nov/day19/user-defined-module/connect-module.py) with [`sampledata.py`](../../class-materials/module-04-python/class-examples/2024-11-nov/day19/user-defined-module/sampledata.py), [`day20/to-do-list.py`](../../class-materials/module-04-python/class-examples/2024-11-nov/day20/to-do-list.py), [`countdown-calc.py`](../../class-materials/module-04-python/class-examples/2024-11-nov/day20/countdown-calc.py)
- May 2024: [`day18-python/user-defined-module/connect.py`](../../class-materials/week1/day18-python/user-defined-module/connect.py)
- Python lessons: [`import module/connectprg.py`](../../class-materials/module-04-python/python-lessons/import%20module/connectprg.py), [`namemain.py`](../../class-materials/module-04-python/python-lessons/namemain.py), [`rand.py`](../../class-materials/module-04-python/python-lessons/rand.py), [`dice_roll.py`](../../class-materials/module-04-python/python-lessons/dice_roll.py), [`passgen.py`](../../class-materials/module-04-python/python-lessons/passgen.py), [`passwordstrengthcheck.py`](../../class-materials/module-04-python/python-lessons/passwordstrengthcheck.py), [`osandplatform.py`](../../class-materials/module-04-python/python-lessons/osandplatform.py), [`graph.py`](../../class-materials/module-04-python/python-lessons/graph.py)
- Notes: [`python modules.txt`](../../class-materials/module-04-python/python-lessons/py%20resources/python%20modules.txt), [`exceptions in python.txt`](../../class-materials/module-04-python/python-lessons/py%20resources/exceptions%20in%20python.txt), [`python script vs module.txt`](../../class-materials/module-04-python/python-lessons/py%20resources/python%20script%20vs%20module.txt)

## Practice
1. [`to-do-list.py`](../../class-materials/week1/day15-python/python-programs/to-do-list.py) and [`shopping-list.py`](../../class-materials/week1/day15-python/python-programs/shopping-list.py): save the list to a text file so it is still there next time.
2. [`countdown-calc.py`](../../class-materials/week1/day15-python/python-programs/countdown-calc.py) and [`timer-with-sound.py`](../../class-materials/week1/day15-python/python-programs/timer-with-sound.py)
3. [`API-weather/weather-api.py`](../../class-materials/module-04-python/python-lessons/API-weather/weather-api.py): get a free key from openweathermap.org and paste it where it says `YOUR_OPENWEATHERMAP_API_KEY`. Never commit a real key to GitHub.

## Build it into NB News
Finish [`python/news_desk.py`](../../python/news_desk.py), a menu like the to-do list:
1. View stories, 2. Add a story, 3. Remove a story, 4. Save and exit, 5. Exit without saving.

It reads the stories from [`site/js/news-data.js`](../../site/js/news-data.js) with the `json` module and writes them back when you save. Run `python python/news_desk.py`, add a story, save, and refresh the home page: your story is a new card. Python and JavaScript are sharing the same data.
