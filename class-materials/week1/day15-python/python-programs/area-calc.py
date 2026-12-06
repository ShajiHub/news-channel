import math

def area_of_square(side):
    return side ** 2

def area_of_rectangle(length, width):
    return length * width

def area_of_circle(radius):
    return math.pi * radius ** 2

print("1. Square")
print("2. Rectangle")
print("3. Circle")

choice = input("Choose a shape: ")

if choice == "1":
    side = float(input("Enter the side length of the square: "))
    print(f"The area of the square is {area_of_square(side)}")
elif choice == "2":
    length = float(input("Enter the length of the rectangle: "))
    width = float(input("Enter the width of the rectangle: "))
    print(f"The area of the rectangle is {area_of_rectangle(length, width)}")
elif choice == "3":
    radius = float(input("Enter the radius of the circle: "))
    print(f"The area of the circle is {area_of_circle(radius)}")
else:
    print("Invalid choice.")
