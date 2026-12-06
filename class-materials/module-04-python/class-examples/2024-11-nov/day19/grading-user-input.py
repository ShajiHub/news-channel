#user input
#everything from input will be stored as string. you have to do type conversion based on your need.
marks = int(input("Enter the marks : "))

if marks >= 90:
    grade = "A"
elif marks >= 80:
    grade = "B"
elif marks >= 70:
    grade = "C"
elif marks >= 60:
    grade = "D"
else:
    grade = "F"

print(f"Your grade is {grade}.")