# 3. Variables and Data Types
# Variables store data, and Python supports various data types like integers, floats, and strings.

# Integer
# x = 5

# Float
# y = 3.14

# String
# name = "Alice"

# print(x, y, name)

# 1. Variables and Data Types
# Python is a dynamically typed language, meaning you don’t need to declare the type of variable beforehand; it’s determined automatically. However, here are some common data types:

# Integer: Whole numbers, both positive and negative.
# age = 25

# Float: Decimal numbers.
# pi = 3.1415

# String: A sequence of characters enclosed in single or double quotes.
# name = "Alice"

# Boolean: Represents either True or False.
# is_student = True


# 4. Basic Arithmetic Operations
# Python can perform arithmetic operations such as addition, subtraction, multiplication, and division.

# a = 10
# b = 3

# Addition
# print(a + b)

# Subtraction
# print(a - b)

# Multiplication
# print(a * b)

# Division
# print(a / b)

# Modulus (remainder)
# print(a % b)

x = 100
i = 100.6
# a=10
# b=10
# c=10
# = assign
# == comparison

a=b=c= 10
age = True #boolean

fname="Shushmitha" #string
PI = 3.14
# is single line comment
# no semicolons needed

"""
This can be used for multi line 
comment

"""
#variables change during program execution
x = 900
# PI = 90.45 Constant will accept the change in python
print(x)
print(type(x)) # to know the data type of the variable
print(i)
print(type(i))
print(fname)
print(type(fname))
print(PI)
print(type(PI))
print(a,b,c)
sum = x + i #addition
print(sum)
#concat with other datatype is not accepted here in python
# string must be concatenated with string
concat = str(i) + fname #string+integer-you have to convert to string before concatenation
print(concat)