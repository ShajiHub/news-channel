to_do_list = []

# to_do_list - snake case - variable names
# toDoList - Camel case - function names
# ToDoList - Pascal case - class names

while True:
    print("\nTo do List")
    print("1. Add item")
    print("2. Remove item")
    print("3. View items")
    print("4. Exit")

    # choice = int(input("Choose the option : "))

    # if choice == 1:

    choice = input("\nChoose the option : ")

    if choice == "1":
        item = input("\nEnter the item to add: ")
        to_do_list.append(item)
        print(f"{item} is added in to do list")
    elif choice == "2":
        item = input("\nEnter the item to delete: ")
        if item in to_do_list:
            to_do_list.remove(item)
            print(f"{item} is removed from list")
        else:
            print(f"{item} is not in the todo list")
    elif choice == '3':
        print("The list of items in todolist")
        if to_do_list:
            for index_num, item in enumerate(to_do_list, start=1):
                print(f"{index_num}. {item}")
        else:
            print("The todo list is empty")
    elif choice=="4":
        print("Exiting todo list")
        break
    else:
        print("Please choose the right option between 1-4")
















