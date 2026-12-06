todo_list = []

def show_menu():
    print("\nMenu:")
    print("1. View To-Do List")
    print("2. Add Task")
    print("3. Remove Task")
    print("4. Exit")

def view_todo():
    if not todo_list:
        print("Your to-do list is empty.")
    else:
        for index, task in enumerate(todo_list, start=1):
            print(f"{index}. {task}")

def add_task():
    task = input("Enter the task: ")
    todo_list.append(task)
    print(f'"{task}" has been added to your to-do list.')

def remove_task():
    view_todo()
    task_num = int(input("Enter the number of the task to remove: "))
    if 1 <= task_num <= len(todo_list):
        removed_task = todo_list.pop(task_num - 1)
        print(f'"{removed_task}" has been removed from your to-do list.')
    else:
        print("Invalid task number.")

while True:
    show_menu()
    choice = input("Choose an option: ")

    if choice == "1":
        view_todo()
    elif choice == "2":
        add_task()
    elif choice == "3":
        remove_task()
    elif choice == "4":
        print("Goodbye!")
        break
    else:
        print("Invalid choice, please try again.")
