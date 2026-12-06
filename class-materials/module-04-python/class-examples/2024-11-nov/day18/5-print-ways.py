first_name = "John"
last_name = "Doe"

welcome_msg = first_name + " " + last_name
print("Welcome to your profile ! ",welcome_msg)

#older way
print("Welcome to your profile {} {}!".format(first_name,last_name))

#new way
print(f"Welcome to your profile {first_name} {last_name}!")