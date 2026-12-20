<p align="center">
  <img src="assets/banner.svg" alt="Python CLI Task Manager banner">
</p>

<p align="center">
  <a href="https://Maria7-devloper.github.io/python-cli-task-manager/">
    <img src="https://img.shields.io/badge/LIVE%20PREVIEW-OPEN%20WEBSITE-7057e8?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Preview">
  </a>
</p>

# Python CLI Task Manager




## 1. Project Title and Overview

**Project Name:** Python CLI Task Manager

The Python CLI Task Manager is a command-line application designed to help users organize daily tasks. It supports adding, viewing, searching, updating, deleting, and filtering tasks. A separate analyzer collects task information independently and generates a progress report.

Both programs are compulsory and are stored in separate Python files.

## 2. Description of Both Programs

![Features of both programs](assets/features.svg)

### Program 1: `task_manager.py`

This interactive menu-based program allows users to:

- Add tasks with a title, description, category, unique ID, and initial `Pending` status.
- Display all tasks with their complete details.
- Search for a task by numeric ID or title.
- Update a task status to `Pending` or `Completed`.
- Delete a task by ID.
- Display tasks from a selected category.
- Count total, pending, and completed tasks.
- Continue using the menu until Exit is selected.

The available categories are `Study`, `Work`, `Personal`, and `Health`. Empty titles and descriptions are rejected. Task data is held in memory and is cleared when the program exits.

![Menu flow of Program 1](assets/menu-flow.svg)

### Program 2: `task_summary_analyzer.py`

This is a separate program and does not read data from Program 1. It asks how many tasks the user wants to analyze, then collects each task's title, category, and status. It validates the inputs and reports:

- Total, completed, and pending tasks.
- Number of tasks in each category.
- Completion percentage.
- Lists of pending and completed tasks.

Zero tasks are supported and produce a 0.00% completion rate.

![Steps of Program 2](assets/analyzer-flow.svg)

## 3. Python Concepts Used

- **Variables and data types:** strings, integers, floats, lists, tuples, and dictionaries store program data.
- **Input and output:** `input()` collects information and `print()` displays menus and reports.
- **Conditional statements:** `if`, `elif`, and `else` control decisions and validation.
- **Loops:** `while` repeats menus and validation; `for` processes tasks.
- **Functions and parameters:** reusable functions divide the application into manageable parts.
- **Return values:** helper functions return validated input, task records, and updated IDs.
- **Local and global scope:** `CATEGORIES` and `STATUSES` are global constants used by several functions. Variables such as `tasks`, `next_task_id` and `total` are local to their functions and are shared through parameters and return values.
- **String methods:** `.strip()`, `.title()`, and `.casefold()` help normalize and search text.
- **Lists:** `.append()`, `.remove()`, and `len()` manage and count tasks.
- **Tuples:** fixed category and status choices are stored in tuples.
- **Searching and filtering:** tasks are located by ID/title and filtered by category/status.
- **Input validation and error handling:** invalid choices are rejected; `try`/`except ValueError` handles a non-numeric task count in Program 2.
- **Formatted output:** f-strings display readable task details and reports.

## 4. How to Run Both Programs

**Requirement:** Python 3 installed on your computer.

1. Download or clone this repository.
2. Open the project folder in VS Code or a terminal.
3. Run each program separately.

Run Program 1:

```bash
python task_manager.py
```

Run Program 2:

```bash
python task_summary_analyzer.py
```

On some Windows installations, use `py` instead of `python`:

```bash
py task_manager.py
py task_summary_analyzer.py
```

## 5. Sample Input and Output

The output below was captured from actual runs. Text typed by the user appears after each prompt.

### Program 1: `task_manager.py`

Add a task, display all tasks, count tasks, then exit. The repeated menu is shortened to `[menu is displayed again]`.

```text
========== CLI TASK MANAGER ==========
1. Add a New Task
2. Display All Tasks
3. Search for a Task
4. Update Task Status
5. Delete a Task
6. Display Tasks by Category
7. Count Tasks
8. Exit
======================================
Enter your choice (1-8): 1

--- Add New Task ---
Enter task title: Prepare Python assignment
Enter task description: Complete the CLI task manager project
Categories: Study, Work, Personal, Health
Select category: Study
Task added successfully. Your task ID is 1.

[menu is displayed again]

Enter your choice (1-8): 2

--- All Tasks ---
---------------------------------------------
Task ID     : 1
Title       : Prepare Python assignment
Description : Complete the CLI task manager project
Category    : Study
Status      : Pending
---------------------------------------------

[menu is displayed again]

Enter your choice (1-8): 7

--- Task Counts ---
Total tasks     : 1
Pending tasks   : 1
Completed tasks : 0

[menu is displayed again]

Enter your choice (1-8): 8
Thank you for using CLI Task Manager. Goodbye!
```

### Program 2: `task_summary_analyzer.py`

Analyze two tasks, one completed and one pending.

```text
How many tasks do you want to analyze? 2

--- Enter Task 1 ---
Enter task title: Prepare Python assignment
Available categorys: Study, Work, Personal, Health
Enter task category: Study
Available statuss: Pending, Completed
Enter task status: Completed

--- Enter Task 2 ---
Enter task title: Complete project documentation
Available categorys: Study, Work, Personal, Health
Enter task category: Work
Available statuss: Pending, Completed
Enter task status: Pending

========== TASK PROGRESS REPORT ==========
Total tasks              : 2
Completed tasks          : 1
Pending tasks            : 1

Tasks in each category:
Study     : 1
Work      : 1
Personal  : 0
Health    : 0

Task completion          : 50.00%

Pending Tasks:
1. Complete project documentation (Work)

Completed Tasks:
1. Prepare Python assignment (Study)
==========================================
```

## 6. Unit Cases & Test Cases with Test Results

All cases below were executed on Python 3.13 using scripted input. **Unit cases** check one function at a time. **Test cases** run the whole program.

![54 of 54 tests passed](assets/test-results.svg)

### Program 1: `task_manager.py`

#### A. Unit Cases

| Unit ID | Function | Input | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| P1-U01 | `find_task_by_id` | existing ID 1 | Returns that task | Returned the task | PASS |
| P1-U02 | `find_task_by_id` | missing ID 2 | Returns `None` | Returned `None` | PASS |
| P1-U03 | `get_non_empty_input` | spaces, then `" hi "` | Rejects blank; returns `hi` | Returned `hi` | PASS |
| P1-U04 | `get_category` | `x`, then `" wORK "` | Rejects `x`; returns `Work` | Returned `Work` | PASS |
| P1-U05 | `add_task` | `a`, `b`, `study`; next ID 5 | Stores Pending task with ID 5; returns 6 | Task stored; returned 6 | PASS |
| P1-U06 | `display_task` | one task | Prints ID, title, description, category, status | All five fields printed | PASS |
| P1-U07 | `display_all_tasks` | empty list | Prints no-tasks message | `No tasks available.` | PASS |
| P1-U08 | `search_task` | `BOOK` | Finds `Read book` ignoring case | Task displayed | PASS |
| P1-U09 | `update_task_status` | ID 1, `completed` | Status becomes `Completed` | Status is `Completed` | PASS |
| P1-U10 | `delete_task` | ID 1 from two tasks | Only ID 2 remains | Only ID 2 remained | PASS |
| P1-U11 | `display_tasks_by_category` | `work`; one Study and one Work task | Shows only the Work task | Only `Report` shown | PASS |
| P1-U12 | `count_tasks` | 1 Pending, 1 Completed | Total 2, Pending 1, Completed 1 | Counts matched | PASS |
| P1-U13 | `display_menu` | no input | Prints options 1 to 8 | All 8 options printed | PASS |

#### B. Test Cases

| Test ID | Test scenario | Input | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| P1-01 | Add a valid task (Valid) | Read book / Chapter one / Study | ID 1, status Pending | ID 1 and Pending displayed | PASS |
| P1-02 | Empty task title (Invalid) | spaces, then `T` | Blank title rejected | `Input cannot be empty` shown; then accepted | PASS |
| P1-03 | Empty description (Invalid) | Enter, then `D` | Blank description rejected | `Input cannot be empty` shown; then accepted | PASS |
| P1-04 | Invalid category (Invalid) | `Sports`, then `Work` | Invalid category rejected | `Invalid category` shown; task added | PASS |
| P1-05 | View empty task list (Boundary) | option 2 | No-tasks message | `No tasks available.` | PASS |
| P1-06 | Search existing task by ID (Valid) | `1` | Task details shown | Task details shown | PASS |
| P1-07 | Search by partial title, any case (Valid) | `book` | Task details shown | Task details shown | PASS |
| P1-08 | Search non-existing task (Invalid) | `99` and `xyz` | Not-found message | `Task not found.` | PASS |
| P1-09 | Empty search value (Boundary) | Enter | Validation message | `Search value cannot be empty.` | PASS |
| P1-10 | Update task status (Valid) | ID 1, `Completed` | Status becomes Completed | Status shown as Completed | PASS |
| P1-11 | Invalid status (Invalid) | `Done`, then `pending` | `Done` rejected | `Invalid status` shown; updated to Pending | PASS |
| P1-12 | Update with invalid ID (Invalid) | `9` and `abc` | Error message for each | `Task ID not found.` and `Invalid task ID` | PASS |
| P1-13 | Delete a task (Valid) | ID 1 | Confirmation; task removed | Deleted; list empty | PASS |
| P1-14 | Delete with invalid ID (Invalid) | `9` and `-1` | Error message for each | `Task ID not found.` and `Invalid task ID` | PASS |
| P1-15 | Display by category (Valid, Boundary) | `study`, then `Health` | Matching task; empty-category message | Both shown correctly | PASS |
| P1-16 | Count with no tasks (Boundary) | option 7 | Total 0 | `Total tasks : 0` | PASS |
| P1-17 | Count mixed statuses (Valid) | 2 tasks, 1 completed | Total 2, Pending 1, Completed 1 | Counts matched | PASS |
| P1-18 | Invalid menu option (Invalid) | `0`, `9`, `hello`, Enter | Error shown; program continues | `Invalid menu choice` shown; no crash | PASS |
| P1-19 | Exit application (Valid) | `8` | Goodbye message; program ends | Goodbye shown; exit code 0 | PASS |
| P1-20 | IDs stay unique after delete (Boundary) | add 2, delete ID 1, add 1 | New task gets ID 3 | New task ID 3 | PASS |

### Program 2: `task_summary_analyzer.py`

#### A. Unit Cases

| Unit ID | Function | Input | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| P2-U01 | `get_task_count` | `3` | Returns integer 3 | Returned 3 | PASS |
| P2-U02 | `get_task_count` | `-2`, then `0` | Rejects negative; returns 0 | Returned 0 | PASS |
| P2-U03 | `get_task_count` | `abc`, then `2` | Rejects text; returns 2 | Returned 2 | PASS |
| P2-U04 | `get_non_empty_title` | blank, then `" T "` | Rejects blank; returns `T` | Returned `T` | PASS |
| P2-U05 | `get_valid_choice` | `gym`, then `health`; categories | Rejects `gym`; returns `Health` | Returned `Health` | PASS |
| P2-U06 | `get_valid_choice` | `no`, then `completed`; statuses | Rejects `no`; returns `Completed` | Returned `Completed` | PASS |
| P2-U07 | `collect_tasks` | `1`, `A`, `work`, `pending` | Returns a list with one task | One task returned | PASS |
| P2-U08 | `collect_tasks` | `0` | Returns an empty list | Returned `[]` | PASS |
| P2-U09 | `generate_report` | empty list | 0 tasks, 0.00%, no errors | 0.00% and `None` lists | PASS |
| P2-U10 | `generate_report` | 1 Completed, 2 Pending, all Study | 33.33%; Study count 3 | Values matched | PASS |

#### B. Test Cases

| Test ID | Test scenario | Input | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| P2-01 | Multiple valid tasks (Valid) | 2 tasks | All collected; report shown | Report listed both tasks | PASS |
| P2-02 | Zero tasks (Boundary) | `0` | Zero counts, 0.00% | Total 0, 0.00%, lists `None` | PASS |
| P2-03 | Empty title (Invalid) | spaces, then `A` | Blank title rejected | `Task title cannot be empty` shown | PASS |
| P2-04 | Invalid category (Invalid) | `Gym`, then `Health` | `Gym` rejected | `Invalid category` shown | PASS |
| P2-05 | Invalid status (Invalid) | `Done`, then `pending` | `Done` rejected | `Invalid status` shown | PASS |
| P2-06 | All completed (Boundary) | 2 completed | 100% completion | 100.00% | PASS |
| P2-07 | All pending (Boundary) | 2 pending | 0% completion | 0.00% | PASS |
| P2-08 | Mixed statuses (Valid) | 1 completed, 2 pending | 33.33% completion | 33.33% | PASS |
| P2-09 | Same category repeated (Valid) | 2 Study tasks | Study count 2 | `Study : 2` | PASS |
| P2-10 | Non-numeric task count (Invalid) | `abc`, `2.5`, Enter, then `0` | Each rejected | `Invalid number` shown | PASS |
| P2-11 | Negative task count (Invalid) | `-1`, then `0` | Negative rejected | `cannot be negative` shown | PASS |

### Result Summary

| Program | Unit cases passed | Test cases passed |
|---|---|---|
| `task_manager.py` | 13 | 20 |
| `task_summary_analyzer.py` | 10 | 11 |

**Known limitation:** In Program 1, entering an unusual digit character such as `²` as a search value or task ID stops the program with a `ValueError`. This is because `isdigit()` accepts it but `int()` does not.

## 7. Author Details

- **Author Name:** Maria Shabbir
- **GitHub Username:** [Maria7-devloper](https://github.com/Maria7-devloper)
- **GitHub Repository:** https://github.com/Maria7-devloper/python-cli-task-manager
- **Email Address:** mariashabbirdev@gmail.com

---

**Project submission files:** `task_manager.py`, `task_summary_analyzer.py`, and `README.md`.
