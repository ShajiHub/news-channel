# This is comment
# Welcome to first program in python

# variables and constants

x = 10
y = 78.6
first_name = "John"
last_name = "Doe"
# addition using + operator
total = x + y

print("X value is:",x)
print("Y value is:",y)
print("Total is:",total)
x=90
# constant variable will be in capital
PI = 3.14
# PI = 9.6 it's allowed but try not to change constant values
print("PI value is:",PI)
print("X value is:",x)



print("X value is:",x,"Type is",type(x))
print("Y value is:",y,"Type is",type(y))
print("The first name is:",first_name,"Type is",type(first_name))
print("convert integer too float",float(x))
# concatenation
# merge = first_name+x it will not work data type mismatch will happen
# type converstion has to be done here convert integer to string str(any value)
merge = first_name+str(x)
print(merge)