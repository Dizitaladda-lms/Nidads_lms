import json
import os

FILE_NAME ="tasks.json"

def load_tasks():
    if os.path.exists(FILE_NAME):
        try:
            with open(FILE_NAME, 'r') as file:
                return json.load(file)
        except(json.JSONDecodeError, OSError):
            return []
    return[]

def save_tasks(tasks):
    with open(FILE_NAME, 'w') as file:
        json.dump(tasks, file, indent=4)

def add_task(tasks):
    task_name = input("Enter the task :").strip()

    if not task_name:
        print("Task name cannot be empty !")
        return

    new_task = {
        "id": max((task["id"] for task in tasks), default=0) + 1,
        "title": task_name,
        "completed":False
    
    }

    tasks.append(new_task)
    save_tasks(tasks)
    print("Task added successfully !")

def view_tasks(tasks):
    if not tasks:
        print("No tasks found !")
        return

    print("\n-------- tasks --------")

    for task in tasks:
        status = "completed" if task["completed"] else "pending"
        print(f'{task["id"]}. {task["title"]} - {status}')

def complete_task(tasks):
    view_tasks(tasks)

    if not tasks:
        return

    try:
        task_id = int(input("Enter the ID to complete:"))

        for task in tasks:
            if task["id"] == task_id:
                task["completed"] = True
                save_tasks(tasks)
                print("task marked as completed !")
                return
        print("Task ID not found !")

    except valueError:
        print("Enter a valid number !")

def search_task(tasks):
    keyword = input("Enter task name to search :").strip().lower()

    Result =[
    task for task in tasks
    if keyword in task["title"].lower()
    ]

    if results:
        for task in results:
            print(task["id"], task["title"])

    else:
        print("No matching task found!")

def main():
    task = load_tasks()

    while True:
        print("\n-----TO DO LIST-----")
        print("1. Add Task")
        print("2. View Tasks")
        print("3.complete Task")
        print("4.Delete Task")
        print("5.Search Task")
        print("6. Exit")

        choice = input("Enter your choice: ").strip()

        if choice =="1":
            add_task(task)
        elif choice == "2":
            view_tasks(task)
        elif choice =="3":
            complete_task(task)
        elif choice =="4":
            delete_task(task)
        elif choice =="5":
            search_task(task)
        elif choice == "6":
            save_tasks(task)
            print("Thank you for using TO dO LIST !")
            break
        else:
            print("Invalid choice ! please enter a valid option.")
if __name__ == "__main__":
    main()        
  


                




