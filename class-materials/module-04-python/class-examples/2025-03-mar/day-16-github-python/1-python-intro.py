#Variables
#variables cannot start with number but can include a-z A-Z 0-9 _
price=89.7
mark = 90 #integer
mark1 = 89.0 #float
first_name = "John"
isValid = True
a=b=c=10
x,y,z=78,89,45
print(mark)
print(type(mark))

print(mark1)
print(type(mark1))
print(first_name)
print(type(first_name))

print(isValid)
print(type(isValid))
#  a + b  operand operator operand
mark=900
total = mark + mark1
print("The total is:",total)

#constant
PI = 3.14
print(PI)
# python will accept the change in constant
PI = 9.0
print(PI)
# print(first_name+mark) concatenation with different data type will not work
#you have to do type conversion
#casting
print(first_name+str(mark))
string_check = str(mark)
dollarsign = "$"
print(dollarsign+str(price))