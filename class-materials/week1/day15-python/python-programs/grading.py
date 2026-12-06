#if/match-case/dictionary mapping

marks = int(input("Enter your marks: "))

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

# match-case 
#match-case introduced in Python 3.10

# _ is a wildcard pattern used to match any value.
# The match block checks the value of marks against each condition in a sequential manner, similar to the if-elif structure.

marks = int(input("Enter your marks: "))

match marks:
    case _ if marks >= 90:
        grade = "A"
    case _ if marks >= 80:
        grade = "B"
    case _ if marks >= 70:
        grade = "C"
    case _ if marks >= 60:
        grade = "D"
    case _:
        grade = "F"

print(f"Your grade is {grade}.")

# using a dictionary (another switch-like pattern):

marks = int(input("Enter your marks: "))

def get_grade(marks):
    return {
        marks >= 90: "A",
        marks >= 80: "B",
        marks >= 70: "C",
        marks >= 60: "D"
    }.get(True, "F")  # Defaults to "F" if no other condition is met.

grade = get_grade(marks)
print(f"Your grade is {grade}.")

# dictionary_mapping

def get_grade(marks):
    grade_map = {
        range(90, 101): "A",  # 90-100 inclusive
        range(80, 90): "B",   # 80-89
        range(70, 80): "C",   # 70-79
        range(60, 70): "D"    # 60-69
    }

    for grade_range, grade in grade_map.items():
        if marks in grade_range:
            return grade
    return "F"  # If the marks don't fall into any of the above ranges

marks = int(input("Enter your marks: "))
grade = get_grade(marks)
print(f"Your grade is {grade}.")
# Explanation:
# A dictionary grade_map is used, where each key is a range object representing the mark ranges, and the value is the corresponding grade.
# The function get_grade loops through the dictionary, checking if the marks fall within each range.
# If a match is found, it returns the corresponding grade. If no match is found, it defaults to returning "F".