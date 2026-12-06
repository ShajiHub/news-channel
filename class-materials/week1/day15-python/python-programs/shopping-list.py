# Initialize an empty shopping list
shopping_list = []

while True:
    print("\nShopping List Menu:")
    print("1. Add item")
    print("2. Remove item")
    print("3. View shopping list")
    print("4. Exit")

    choice = input("Choose an option (1-4): ")

    if choice == "1":
        item = input("Enter the item to add: ")
        shopping_list.append(item)
        print(f"{item} has been added to the shopping list.")
        
    elif choice == "2":
        item = input("Enter the item to remove: ")
        if item in shopping_list:
            shopping_list.remove(item)
            print(f"{item} has been removed from the shopping list.")
        else:
            print(f"{item} is not in the shopping list.")
            
    elif choice == "3":
        print("\nYour Shopping List:")
        if shopping_list:
            for idx, item in enumerate(shopping_list, start=1):
                print(f"{idx}. {item}")
        else:
            print("The shopping list is empty.")

    elif choice == "4":
        print("Exiting the program. Goodbye!")
        break

    else:
        print("Invalid choice. Please choose a valid option.")


# Explanation
# enumerate():

# enumerate() is a built-in Python function that adds a counter (index) to an iterable (like a list or tuple).
# It returns a tuple containing the index and the item from the iterable.
# shopping_list:

# This is the list being iterated over. For example:
# python
# Copy code
# shopping_list = ["Apples", "Bananas", "Carrots"]
# start=1:

# By default, enumerate() starts counting from 0. Using start=1 changes the starting index to 1.
# idx, item:

# During each iteration, enumerate() provides:
# idx: The current index of the item (starting from 1 in this case).
# item: The current element in the list.
# f"{idx}. {item}":

# This is an f-string used for string formatting.
# It formats the index and item in the desired output format (e.g., "1. Apples").