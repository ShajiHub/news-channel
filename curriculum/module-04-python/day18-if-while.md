# Day 18: If, while and dictionaries

## Goal
Make decisions, repeat until the user is done, and count things with a dictionary.

## Topics
- `if`, `elif`, `else`; indentation instead of `{ }`
- Comparison and logical operators: `and`, `or`, `not`
- `while` loops, `break` and `continue`; `while True` with a way out
- Lists `[ ]` and dictionaries `{ "key": value }`; `in`, `+= 1`
- `max(votes, key=votes.get)` to find the winner

## Class examples
- Nov 2024: [`day18/3-python-if.py`](../../class-materials/module-04-python/class-examples/2024-11-nov/day18/3-python-if.py), [`4-while-loop.py`](../../class-materials/module-04-python/class-examples/2024-11-nov/day18/4-while-loop.py)
- Jan 2025: [`day19/while.py`](../../class-materials/module-04-python/class-examples/2025-01-jan/day19/while.py), [`voting-system.py`](../../class-materials/module-04-python/class-examples/2025-01-jan/day19/voting-system.py)
- Mar 2025: [`day18/while.py`](../../class-materials/module-04-python/class-examples/2025-03-mar/day18/while.py), [`voting_system.py`](../../class-materials/module-04-python/class-examples/2025-03-mar/day18/voting_system.py)
- May 2024: [`day16-python/3-if-kinds.py`](../../class-materials/week1/day16-python/3-if-kinds.py), [`day17-python/while-sample.py`](../../class-materials/week1/day17-python/while-sample.py)
- Python lessons: [`if_kinds.py`](../../class-materials/module-04-python/python-lessons/if_kinds.py), [`forifwhile.py`](../../class-materials/module-04-python/python-lessons/forifwhile.py)

## Practice
1. [`guess_the_number.py`](../../class-materials/module-04-python/python-lessons/guess_the_number.py) and [`guess-number.py`](../../class-materials/week1/day15-python/python-programs/guess-number.py)
2. [`rock-paper.py`](../../class-materials/week1/day15-python/python-programs/rock-paper.py): add a score that counts wins until the player types quit.
3. [`even-odd.py`](../../class-materials/week1/day15-python/python-programs/even-odd.py) and [`largest.py`](../../class-materials/week1/day15-python/python-programs/largest.py)

## Build it into NB News
Write the readers' poll, [`python/readers_poll.py`](../../python/readers_poll.py): readers vote for their favourite section (World, Sports, Entertainment, Lifestyle) until someone types `exit`, then it prints a bar for each section and the winner. It is the class voting system with news sections as the candidates.

Run it with `python python/readers_poll.py`. What happens if someone types `sports` in lower case? How does `.title()` fix it?
