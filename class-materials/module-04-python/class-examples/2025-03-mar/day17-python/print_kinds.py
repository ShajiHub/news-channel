first_name = input("Enter the first name: ")
last_name = input("Enter the last name: ")

english = input("Enter the English mark: ")
french = input("Enter the french mark: ")
maths = input("Enter the maths mark: ")

total = int(english)+int(french)+int(maths)

print(first_name,last_name,'got',total,'marks')

print("{} {} got {} marks as total!!!".format(first_name,last_name,total))


print(f"{first_name} {last_name} got {total} marks as total!!!")