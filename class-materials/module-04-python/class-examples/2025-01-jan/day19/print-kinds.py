# fname = "John"
fname = input("Enter student name:")

mark1 = input("Enter student mark1:")
mark2 = input("Enter student mark2:")
# print(fname + "got " + int(mark1)+int(mark2) + "as total!")
total = int(mark1) + int(mark2)
print("{} got {} as total!".format(fname,total))

# most frequently used way
print(f"{fname} got {total} as total!")