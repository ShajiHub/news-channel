"""
Write a Python if … else statement in the code box below that sets the variable m to the smaller of a and b.
"""
a = 100
b = 50


if a < b:
    m = a
else:
    m = b

print(m)    


m = a if a < b else b

print(m)    
m = min(a, b)

print(m)    


print ("\n\n\n")

num1 = int(input("Enter num1\n"))
num2 = int(input("Enter num2\n"))
num3 = int(input("Enter num3\n"))

if (num1 >= num2) and (num1 >= num3):
    largeNum = num1
elif (num2 >= num1) and (num2 >= num3):
    largeNum = num2
else:
    largeNum = num3

print('\nThe largest number is: ', largeNum)





print('\nThe largest number is: ', max(num1, num2, num3))
print('\nThe Smallest number is: ', min(num1, num2, num3))




def largestNum(num1,num2,num3):
    if (num1 >= num2) and (num1 >= num3):
       largeNum = num1
    elif (num2 >= num1) and (num2 >= num3):
      largeNum = num2
    else:
      largeNum = num3
    return largeNum

largestNum(num1,num2,num3)

print('\nThe largest number is: ', largeNum)