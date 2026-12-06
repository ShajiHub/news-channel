# 1. Basic for Loop with a List

fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)
# Output:

# apple
# banana
# cherry
# The loop automatically assigns each item to the variable fruit one by one.


# 2. Using for with range()
# Example: Looping a Fixed Number of Times

for i in range(5):
    print(i)
# Output:

# 0
# 1
# 2
# 3
# 4
# range(5) generates numbers from 0 to 4 (not including 5).

# Example: Using range(start, stop, step)

for i in range(1, 10, 2):  # Start at 1, go up to 10, increment by 2
    print(i)
# Output:

# 1
# 3
# 5
# 7
# 9




# 3. Iterating Over Strings


word = "Python"
for letter in word:
    print(letter)
# Output:

# P
# y
# t
# h
# o
# n
# Each character in the string is iterated over.



# 4. Iterating Over Dictionaries

student = {"name": "Alice", "age": 25, "course": "Python"}

for key in student:
    print(key, "->", student[key])
# Output:

# name -> Alice
# age -> 25
# course -> Python

# To loop over keys and values together:

for key, value in student.items():
    print(f"{key}: {value}")


# 5. Using for with enumerate()


# enumerate() provides both the index and the value in a list.

fruits = ["apple", "banana", "cherry"]
for index, fruit in enumerate(fruits):
    print(index, fruit)
# Output:

# 0 apple
# 1 banana
# 2 cherry

# The index variable keeps track of position.



# 6. Using for with zip()
# zip() allows you to iterate over multiple lists at the same time.


names = ["Alice", "Bob", "Charlie"]
scores = [85, 90, 78]

for name, score in zip(names, scores):
    print(f"{name}: {score}")

# Output:

# Alice: 85
# Bob: 90
# Charlie: 78


# 7. for Loop with else
# An else block runs after the loop finishes (if no break is used).


for i in range(3):
    print(i)
else:
    print("Loop completed!")
# Output:

# 0
# 1
# 2
# Loop completed!
# If break is used, else won’t execute.


# 8. Breaking Out of a for Loop

for num in range(1, 6):
    if num == 3:
        print("Stopping at", num)
        break
    print(num)
# Output:

# 1
# 2
# Stopping at 3
# The loop stops when num == 3.


# 9. Skipping an Iteration with continue

for num in range(1, 6):#excludes 6
    if num == 3:
        continue  # Skips number 3
    print(num)
# Output:

# 1
# 2
# 4
# 5



# 10. Nested for Loops

for i in range(1, 4):
    for j in range(1, 4):
        print(f"i={i}, j={j}")
# Output:

# i=1, j=1
# i=1, j=2
# i=1, j=3
# i=2, j=1
# i=2, j=2
# i=2, j=3
# i=3, j=1
# i=3, j=2
# i=3, j=3
# The outer loop runs 3 times, and for each iteration, the inner loop runs 3 times.
