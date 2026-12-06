fname = "John"
print(fname[0])
print(fname[3])
# in python every string is a list/array


for letter in fname:
    print(letter)

# with a list
fruits = ["apple","banana","cherry"]
for fruit in fruits:
    print(fruit)

#with range
for i in range(5): #range will start from 0 exclude last number
    print(i)

#range with start,stop,step
print("range with start,stop,step")
for i in range(9,20,1): #excludes last number
    print(i)

#dictionary - collection of key-value pairs. each keyvalue is unique
my_dict = {"name":"John","age":25,"city":"Scarborough"}
# Keys: "name","age","city"
# values: "John", 25, "Scarborough"

# Dictionary with Different Data Types

# complex_dict = {
#     "name": "Alice",
#     "age": 25,
#     "hobbies": ["reading", "cycling"],
#     "education": {"degree": "BSc", "field": "Computer Science"}
# }

#zip( aloows to iterate over multiple list at the same time)
fruit_list = ["apple","banana","cherry"]
fruit_count = [30,80,70]

for fruit,num in zip(fruit_list, fruit_count):
    print(f"Fruitname: {fruit}. We have {num} {fruit}")