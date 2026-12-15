# Python CLI Task Manager

## 1. Project Title and Overview

**Project Name:** Python CLI Task Manager

The Python CLI Task Manager is a command-line application designed to help users organize daily tasks. It supports adding, viewing, searching, updating, deleting, and filtering tasks. A separate analyzer collects task information independently and generates a progress report.

Both programs are compulsory and are stored in separate Python files.

## 2. Description of Both Programs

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

### Program 2: `task_summary_analyzer.py`

This is a separate program and does not read data from Program 1. It asks how many tasks the user wants to analyze, then collects each task's title, category, and status. It validates the inputs and reports:

- Total, completed, and pending tasks.
- Number of tasks in each category.
- Completion percentage.
- Lists of pending and completed tasks.

Zero tasks are supported and produce a 0.00% completion rate.

## 3. Python Concepts Used

- **Variables and data types:** strings, integers, floats, lists, tuples, and dictionaries store program data.
- **Input and output:** `input()` collects information and `print()` displays menus and reports.
- **Conditional statements:** `if`, `elif`, and `else` control decisions and validation.
- **Loops:** `while` repeats menus and validation; `for` processes tasks.
- **Functions and parameters:** reusable functions divide the application into manageable parts.
- **Return values:** helper functions return validated input, task records, and updated IDs.
- **Scope:** task lists and counters are local to the relevant functions and main program.
- **String methods:** `.strip()`, `.title()`, and `.casefold()` help normalize and search text.
- **Lists:** `.append()`, `.remove()`, and `len()` manage and count tasks.
- **Tuples:** fixed category and status choices are stored in tuples.
- **Searching and filtering:** tasks are located by ID/title and filtered by category/status.
- **Input validation and error handling:** invalid choices are rejected; `ValueError` is handled when converting the task count.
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

### Program 1: `task_manager.py`

**Sample input sequence:**

```text
1
Prepare Python assignment
Complete the CLI task manager project
Study
2
7
8
```

**Illustrative output (the menu is repeated between operations):**

```text
Task added successfully. Your task ID is 1.

Task ID     : 1
Title       : Prepare Python assignment
Description : Complete the CLI task manager project
Category    : Study
Status      : Pending

Total tasks     : 1
Pending tasks   : 1
Completed tasks : 0

Thank you for using CLI Task Manager. Goodbye!
```

### Program 2: `task_summary_analyzer.py`

**Sample input:**

```text
2
Prepare Python assignment
Study
Completed
Complete project documentation
Work
Pending
```

**Illustrative output:**

```text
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
```

## 6. Unit Cases & Test Cases with Test Results

The following test cases were executed against the submitted program files using scripted terminal inputs. PASS means the stated expected behavior was observed in the program output.

### Program 1 — `task_manager.py`

| Test ID | Test scenario | Expected result | Actual result | Status |
|---|---|---|---|---|
| P1-01 | Add a valid task | Task is added with unique ID and Pending status | Task added; ID 1 and Pending status displayed | PASS |
| P1-02 | Enter empty title, then valid title | Empty title rejected; input requested again | Validation message displayed; task accepted after valid title | PASS |
| P1-03 | Enter empty description, then valid description | Empty description rejected | Validation message displayed; valid description accepted | PASS |
| P1-04 | Select invalid category, then valid category | Invalid category rejected | Validation message displayed; valid category accepted | PASS |
| P1-05 | Display tasks when list is empty | No-tasks message displayed | `No tasks available.` displayed | PASS |
| P1-06 | Search for existing task by ID | Matching task details displayed | Matching task details displayed | PASS |
| P1-07 | Search for non-existing task | Task-not-found message displayed | `Task not found.` displayed | PASS |
| P1-08 | Update task status | Status changes to Completed | Update confirmation displayed; Completed status shown | PASS |
| P1-09 | Delete existing task | Task removed with confirmation | Deletion confirmation displayed; task list empty afterward | PASS |
| P1-10 | Enter invalid menu option | Program continues without crashing | Invalid-choice message displayed; menu shown again | PASS |
| P1-11 | Exit application | Program terminates with goodbye message | Goodbye message displayed; process ended | PASS |
| P1-12 | Count tasks | Total, Pending, and Completed counts are correct | Counts matched the test task data | PASS |

### Program 2 — `task_summary_analyzer.py`

| Test ID | Test scenario | Expected result | Actual result | Status |
|---|---|---|---|---|
| P2-01 | Enter multiple valid tasks | All tasks collected and report generated | Both task records and report generated | PASS |
| P2-02 | Enter zero tasks | Zero counts and 0.00% completion shown | Zero counts and 0.00% displayed | PASS |
| P2-03 | Enter empty title, then valid title | Empty title rejected | Validation message displayed; valid title accepted | PASS |
| P2-04 | Enter invalid category, then valid category | Invalid category rejected | Validation message displayed; valid category accepted | PASS |
| P2-05 | Enter invalid status, then valid status | Invalid status rejected | Validation message displayed; valid status accepted | PASS |
| P2-06 | All tasks completed | Completion percentage is 100% | 100.00% displayed | PASS |
| P2-07 | All tasks pending | Completion percentage is 0% | 0.00% displayed | PASS |
| P2-08 | Mix of completed and pending tasks | Correct counts and percentage displayed | 1 completed, 1 pending, 50.00% displayed | PASS |
| P2-09 | Multiple tasks in same category | Category count includes all matching tasks | Study category count displayed as 2 | PASS |
| P2-10 | Enter invalid task count, then zero | Invalid count rejected; zero accepted | Error message displayed; zero-task report generated | PASS |
| P2-11 | Enter negative task count, then zero | Negative count rejected | Validation message displayed; zero accepted | PASS |

**Testing note:** These results apply to the submitted code version. If you edit either program, run the relevant tests again and update this table if any result changes.

## 7. Author Details

- **Author Name:** Maria Shabbir
- **GitHub Username:** [Maria7-devloper](https://github.com/Maria7-devloper)
- **GitHub Repository:** https://github.com/Maria7-devloper/python-cli-task-manager
- **Email Address:** mariashabbirdev@gmail.com

---

**Project submission files:** `task_manager.py`, `task_summary_analyzer.py`, and `README.md`.
