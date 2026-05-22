export interface BookRec {
  title: string;
  author: string;
  url: string;
  description: string;
}

export interface VideoRec {
  title: string;
  channel: string;
  url: string;
  thumbnail: string | null;
}

export interface LessonContent {
  id: string;
  title: string;
  languageId: string;
  level: string;
  order: number;
  durationMinutes: number;
  type: "concept" | "exercise" | "quiz" | "project";
  description: string;
  content: string;
  codeExample: string | null;
  bookRecommendations: BookRec[];
  videoRecommendations: VideoRec[];
}

export interface CurriculumLevel {
  id: string;
  name: string;
  order: number;
  description: string;
  lessons: LessonContent[];
}

export interface LanguageData {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  totalLessons: number;
  curriculum: CurriculumLevel[];
}

const pythonCurriculum: CurriculumLevel[] = [
  {
    id: "python-beginner",
    name: "Beginner",
    order: 1,
    description: "Master the foundations: syntax, variables, control flow, and functions",
    lessons: [
      {
        id: "py-b-1",
        title: "Python Basics & Syntax",
        languageId: "python",
        level: "beginner",
        order: 1,
        durationMinutes: 20,
        type: "concept",
        description: "Learn Python's philosophy, how to run your first program, and basic syntax rules",
        content: `# Python Basics & Syntax

Python is a high-level, interpreted language known for its clean, readable syntax. Created by Guido van Rossum in 1991, Python emphasizes code readability and simplicity.

## Running Python

You can run Python in several ways:
- **Interactive shell**: Type \`python3\` in your terminal
- **Script file**: Create a \`.py\` file and run \`python3 yourfile.py\`
- **Jupyter Notebooks**: For data science and exploration

## Your First Program

The classic starting point for any language:

\`\`\`python
print("Hello, World!")
\`\`\`

## Comments

Python uses the \`#\` symbol for single-line comments:

\`\`\`python
# This is a comment
print("Hello")  # This comment is inline
\`\`\`

## Python Indentation

Unlike other languages, Python uses **indentation** (whitespace) to define code blocks — not curly braces. This is enforced by the language:

\`\`\`python
if True:
    print("This is indented")  # 4 spaces
    print("So is this")

print("This is not indented")  # outside the if block
\`\`\`

## The print() Function

\`print()\` outputs text to the console. It can take multiple arguments:

\`\`\`python
print("Hello", "World")         # Hello World
print("Value:", 42)             # Value: 42
print("A", "B", sep="-")        # A-B
print("No newline", end="")     # no newline at end
\`\`\`

## Python is Interpreted

Python executes line by line. Each statement runs immediately when the interpreter reaches it.`,
        codeExample: `# Your first Python program
print("Hello, World!")

# Multiple values
print("Python", "is", "awesome")

# Python indentation matters
if 5 > 2:
    print("Five is greater than two!")`,
        bookRecommendations: [
          {
            title: "Python Crash Course",
            author: "Eric Matthes",
            url: "https://nostarch.com/python-crash-course-3rd-edition",
            description: "A hands-on, project-based introduction to Python programming. Perfect for beginners."
          },
          {
            title: "Automate the Boring Stuff with Python",
            author: "Al Sweigart",
            url: "https://automatetheboringstuff.com",
            description: "Free online book focusing on practical automation tasks for non-programmers."
          }
        ],
        videoRecommendations: [
          {
            title: "Python for Beginners - Full Course",
            channel: "freeCodeCamp",
            url: "https://www.youtube.com/watch?v=rfscVS0vtbw",
            thumbnail: null
          },
          {
            title: "Python Tutorial for Beginners",
            channel: "Programming with Mosh",
            url: "https://www.youtube.com/watch?v=kqtD5dpn9C8",
            thumbnail: null
          }
        ]
      },
      {
        id: "py-b-2",
        title: "Variables & Data Types",
        languageId: "python",
        level: "beginner",
        order: 2,
        durationMinutes: 25,
        type: "concept",
        description: "Understand Python's dynamic typing system, core data types, and variable assignment",
        content: `# Variables & Data Types

Variables in Python are dynamically typed — you don't need to declare the type. Python figures it out at runtime.

## Creating Variables

\`\`\`python
name = "Alice"       # str
age = 30             # int
height = 5.9         # float
is_active = True     # bool
\`\`\`

## Core Data Types

### Strings (str)
Text data, enclosed in single or double quotes:

\`\`\`python
first_name = "Alice"
last_name = 'Smith'
full_name = first_name + " " + last_name   # concatenation
greeting = f"Hello, {full_name}!"          # f-string (preferred)
\`\`\`

### Integers (int)
Whole numbers, positive or negative:

\`\`\`python
x = 42
y = -17
big_number = 1_000_000   # underscores for readability
\`\`\`

### Floats (float)
Decimal numbers:

\`\`\`python
pi = 3.14159
temperature = -5.5
\`\`\`

### Booleans (bool)
True or False values (note: capitalized in Python):

\`\`\`python
is_raining = False
has_ticket = True
\`\`\`

## Type Checking & Conversion

\`\`\`python
type(42)          # <class 'int'>
type("hello")     # <class 'str'>

int("42")         # 42  (string to int)
str(42)           # "42" (int to string)
float("3.14")     # 3.14
bool(0)           # False
bool(1)           # True
\`\`\`

## Variable Naming Rules

- Must start with a letter or underscore
- Can contain letters, numbers, underscores
- Case-sensitive: \`name\` and \`Name\` are different
- Use \`snake_case\` by convention in Python`,
        codeExample: `# Variables don't need type declarations
name = "Alice"
age = 25
height = 5.7
is_student = True

# Check types
print(type(name))    # <class 'str'>
print(type(age))     # <class 'int'>

# F-strings for clean formatting
print(f"Name: {name}, Age: {age}")

# Type conversion
year_str = "2024"
year_int = int(year_str)
print(year_int + 1)  # 2025`,
        bookRecommendations: [
          {
            title: "Learning Python",
            author: "Mark Lutz",
            url: "https://www.oreilly.com/library/view/learning-python-5th/9781449355722/",
            description: "Comprehensive deep-dive into Python — the go-to reference for Python fundamentals."
          }
        ],
        videoRecommendations: [
          {
            title: "Python Variables and Data Types",
            channel: "Corey Schafer",
            url: "https://www.youtube.com/watch?v=khKv-8q7YmY",
            thumbnail: null
          }
        ]
      },
      {
        id: "py-b-3",
        title: "Strings In Depth",
        languageId: "python",
        level: "beginner",
        order: 3,
        durationMinutes: 30,
        type: "concept",
        description: "String manipulation, formatting, methods, and slicing — the tools you'll use every day",
        content: `# Strings In Depth

Strings are one of Python's most-used data types. Mastering string operations is essential for any Python developer.

## String Methods

Python strings come packed with built-in methods:

\`\`\`python
s = "  Hello, World!  "

s.upper()        # "  HELLO, WORLD!  "
s.lower()        # "  hello, world!  "
s.strip()        # "Hello, World!"  (removes whitespace)
s.replace("World", "Python")  # "  Hello, Python!  "
s.split(", ")    # ["  Hello", "World!  "]
s.startswith("  Hello")  # True
s.endswith("  ")         # True
len(s)           # 18
\`\`\`

## String Slicing

Access parts of a string with slice notation \`[start:end:step]\`:

\`\`\`python
text = "Python"
text[0]      # "P"   (first character)
text[-1]     # "n"   (last character)
text[0:3]    # "Pyt" (index 0, 1, 2)
text[2:]     # "thon" (from index 2 to end)
text[:4]     # "Pyth" (from start to index 3)
text[::-1]   # "nohtyP" (reversed!)
\`\`\`

## F-Strings (Formatted String Literals)

The modern way to embed expressions in strings (Python 3.6+):

\`\`\`python
name = "Alice"
age = 30
score = 98.5

print(f"Name: {name}")
print(f"Age next year: {age + 1}")
print(f"Score: {score:.1f}%")   # 1 decimal place
print(f"{'Alice':>10}")         # right-align in 10 chars
\`\`\`

## Multi-line Strings

Use triple quotes for multi-line text:

\`\`\`python
message = """
This is a
multi-line
string
"""
\`\`\`

## String Formatting with .format()

An older but still valid method:

\`\`\`python
print("Hello, {}!".format("Alice"))
print("Score: {:.2f}".format(98.567))   # 98.57
\`\`\``,
        codeExample: `text = "Hello, Python World!"

# Common methods
print(text.upper())
print(text.lower())
print(text.replace("World", "Developer"))
print(text.split(", "))

# Slicing
print(text[0:5])    # Hello
print(text[-6:])    # World!
print(text[::-1])   # reversed

# F-strings
name = "Alice"
score = 95.7
print(f"Student {name} scored {score:.1f}%")`,
        bookRecommendations: [
          {
            title: "Python Tricks: The Book",
            author: "Dan Bader",
            url: "https://realpython.com/products/python-tricks-book/",
            description: "A collection of Python best practices and patterns, including excellent string handling chapters."
          }
        ],
        videoRecommendations: [
          {
            title: "Python String Methods",
            channel: "Corey Schafer",
            url: "https://www.youtube.com/watch?v=k9TUPpGqYTo",
            thumbnail: null
          }
        ]
      },
      {
        id: "py-b-4",
        title: "Control Flow: if/elif/else",
        languageId: "python",
        level: "beginner",
        order: 4,
        durationMinutes: 20,
        type: "concept",
        description: "Make decisions in code using conditions, comparisons, and logical operators",
        content: `# Control Flow: if/elif/else

Control flow lets your program make decisions and execute different code based on conditions.

## The if Statement

\`\`\`python
age = 18

if age >= 18:
    print("You are an adult")
\`\`\`

## if/else

\`\`\`python
temperature = 25

if temperature > 30:
    print("It's hot outside")
else:
    print("It's comfortable")
\`\`\`

## if/elif/else

Use \`elif\` for multiple conditions:

\`\`\`python
score = 85

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"

print(f"Grade: {grade}")
\`\`\`

## Comparison Operators

\`\`\`python
x == y    # equal
x != y    # not equal
x > y     # greater than
x < y     # less than
x >= y    # greater than or equal
x <= y    # less than or equal
\`\`\`

## Logical Operators

\`\`\`python
and   # both must be True
or    # at least one must be True
not   # reverses the bool

if age >= 18 and has_id:
    print("Entry allowed")

if is_raining or is_cold:
    print("Bring a jacket")
\`\`\`

## Ternary Expression

A compact one-liner for simple conditions:

\`\`\`python
status = "adult" if age >= 18 else "minor"
\`\`\``,
        codeExample: `score = 78

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"  
elif score >= 70:
    grade = "C"
else:
    grade = "F"

print(f"Score: {score}, Grade: {grade}")

# Logical operators
age = 20
has_id = True

if age >= 18 and has_id:
    print("Access granted")

# Ternary
message = "Pass" if score >= 60 else "Fail"
print(message)`,
        bookRecommendations: [
          {
            title: "Python Crash Course",
            author: "Eric Matthes",
            url: "https://nostarch.com/python-crash-course-3rd-edition",
            description: "Clear, project-based introduction. Chapter 5 covers if statements thoroughly."
          }
        ],
        videoRecommendations: [
          {
            title: "Python If Statements",
            channel: "Corey Schafer",
            url: "https://www.youtube.com/watch?v=DZwmZ8Usvnk",
            thumbnail: null
          }
        ]
      },
      {
        id: "py-b-5",
        title: "Loops: for and while",
        languageId: "python",
        level: "beginner",
        order: 5,
        durationMinutes: 25,
        type: "concept",
        description: "Repeat code with for loops, while loops, range(), and loop control statements",
        content: `# Loops: for and while

Loops let you run the same code multiple times — essential for processing data and automating repetitive tasks.

## The for Loop

Iterates over any sequence (list, string, range, etc.):

\`\`\`python
fruits = ["apple", "banana", "cherry"]

for fruit in fruits:
    print(fruit)
\`\`\`

## range()

Generates a sequence of numbers:

\`\`\`python
for i in range(5):         # 0, 1, 2, 3, 4
    print(i)

for i in range(1, 6):      # 1, 2, 3, 4, 5
    print(i)

for i in range(0, 10, 2):  # 0, 2, 4, 6, 8 (step=2)
    print(i)
\`\`\`

## The while Loop

Runs while a condition is True:

\`\`\`python
count = 0

while count < 5:
    print(count)
    count += 1
\`\`\`

## Loop Control

\`\`\`python
# break: exit the loop immediately
for i in range(10):
    if i == 5:
        break
    print(i)

# continue: skip to next iteration
for i in range(10):
    if i % 2 == 0:
        continue
    print(i)  # only odd numbers
\`\`\`

## enumerate()

Get both index and value:

\`\`\`python
fruits = ["apple", "banana", "cherry"]

for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")
# 0: apple
# 1: banana
# 2: cherry
\`\`\`

## List Comprehensions

A concise way to create lists from loops:

\`\`\`python
squares = [x**2 for x in range(10)]
evens = [x for x in range(20) if x % 2 == 0]
\`\`\``,
        codeExample: `# for loop with list
languages = ["Python", "C", "Java", "JavaScript"]
for lang in languages:
    print(f"Learning: {lang}")

# range
for i in range(1, 6):
    print(f"Step {i}")

# while loop
count = 0
while count < 3:
    print(f"Count: {count}")
    count += 1

# List comprehension
squares = [x**2 for x in range(1, 6)]
print(squares)  # [1, 4, 9, 16, 25]`,
        bookRecommendations: [
          {
            title: "Fluent Python",
            author: "Luciano Ramalho",
            url: "https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/",
            description: "For when you're ready to go deeper. Excellent chapters on iterables and iterators."
          }
        ],
        videoRecommendations: [
          {
            title: "Python Loops",
            channel: "Corey Schafer",
            url: "https://www.youtube.com/watch?v=6iF8Xb7Z3wQ",
            thumbnail: null
          }
        ]
      },
      {
        id: "py-b-6",
        title: "Functions",
        languageId: "python",
        level: "beginner",
        order: 6,
        durationMinutes: 30,
        type: "concept",
        description: "Define reusable blocks of code with parameters, return values, and scope",
        content: `# Functions

Functions let you write reusable, organized code. A function is a named block that performs a specific task.

## Defining a Function

\`\`\`python
def greet(name):
    return f"Hello, {name}!"

message = greet("Alice")
print(message)  # Hello, Alice!
\`\`\`

## Parameters & Arguments

\`\`\`python
def add(a, b):
    return a + b

result = add(3, 4)   # 7
\`\`\`

## Default Parameters

\`\`\`python
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

greet("Alice")             # "Hello, Alice!"
greet("Alice", "Hi")       # "Hi, Alice!"
\`\`\`

## Keyword Arguments

\`\`\`python
def create_user(name, age, role="user"):
    return {"name": name, "age": age, "role": role}

create_user(name="Alice", age=30, role="admin")
create_user("Bob", role="admin", age=25)
\`\`\`

## *args and **kwargs

Accept variable numbers of arguments:

\`\`\`python
def sum_all(*args):
    return sum(args)

sum_all(1, 2, 3, 4, 5)   # 15

def print_info(**kwargs):
    for key, value in kwargs.items():
        print(f"{key}: {value}")

print_info(name="Alice", age=30)
\`\`\`

## Scope

Variables inside a function are local by default:

\`\`\`python
x = 10  # global

def my_func():
    x = 20  # local — doesn't affect the global x
    print(x)  # 20

my_func()
print(x)  # 10 — unchanged
\`\`\``,
        codeExample: `def calculate_bmi(weight_kg, height_m):
    """Calculate BMI from weight and height."""
    bmi = weight_kg / (height_m ** 2)
    return round(bmi, 2)

def classify_bmi(bmi, category="standard"):
    if bmi < 18.5:
        return "Underweight"
    elif bmi < 25:
        return "Normal"
    elif bmi < 30:
        return "Overweight"
    else:
        return "Obese"

bmi = calculate_bmi(70, 1.75)
print(f"BMI: {bmi}")
print(f"Category: {classify_bmi(bmi)}")`,
        bookRecommendations: [
          {
            title: "Python Crash Course",
            author: "Eric Matthes",
            url: "https://nostarch.com/python-crash-course-3rd-edition",
            description: "Chapters 8-9 cover functions and classes with great practical examples."
          }
        ],
        videoRecommendations: [
          {
            title: "Python Functions",
            channel: "Corey Schafer",
            url: "https://www.youtube.com/watch?v=9Os0o3wzS_I",
            thumbnail: null
          }
        ]
      }
    ]
  },
  {
    id: "python-intermediate",
    name: "Intermediate",
    order: 2,
    description: "Lists, dictionaries, OOP, file I/O, error handling, and modules",
    lessons: [
      {
        id: "py-i-1",
        title: "Lists, Tuples & Sets",
        languageId: "python",
        level: "intermediate",
        order: 1,
        durationMinutes: 30,
        type: "concept",
        description: "Master Python's collection types and their unique properties",
        content: `# Lists, Tuples & Sets

Python has multiple collection types, each with different properties and use cases.

## Lists

Ordered, mutable collections:

\`\`\`python
fruits = ["apple", "banana", "cherry"]
fruits.append("date")
fruits.insert(1, "avocado")
fruits.remove("banana")
fruits.sort()
fruits.reverse()
print(fruits)
\`\`\`

## List Methods

\`\`\`python
lst = [3, 1, 4, 1, 5, 9, 2, 6]

lst.append(7)      # add to end
lst.pop()          # remove & return last
lst.pop(0)         # remove & return at index 0
lst.index(4)       # find index of value 4
lst.count(1)       # count occurrences of 1
sorted(lst)        # returns new sorted list
lst.sort()         # sorts in place
\`\`\`

## Tuples

Ordered, immutable collections — faster and use less memory than lists:

\`\`\`python
point = (3, 4)
coordinates = (10.5, 20.3, 5.0)

x, y = point   # unpacking
print(x, y)    # 3 4
\`\`\`

## Sets

Unordered collections of unique elements:

\`\`\`python
unique_nums = {1, 2, 3, 3, 2, 1}
print(unique_nums)  # {1, 2, 3}

a = {1, 2, 3}
b = {2, 3, 4}

a | b   # union: {1, 2, 3, 4}
a & b   # intersection: {2, 3}
a - b   # difference: {1}
\`\`\``,
        codeExample: `# Lists
numbers = [1, 2, 3, 4, 5]
numbers.append(6)
numbers[0] = 10
print(numbers)

# Tuples (immutable)
point = (3, 7)
x, y = point

# Sets (unique values)
tags = {"python", "coding", "python", "learning"}
print(tags)  # {'python', 'coding', 'learning'}

# List comprehension with condition
evens = [n for n in range(20) if n % 2 == 0]
print(evens)`,
        bookRecommendations: [
          {
            title: "Python Cookbook",
            author: "David Beazley & Brian Jones",
            url: "https://www.oreilly.com/library/view/python-cookbook-3rd/9781449357337/",
            description: "Recipes for common Python programming problems. Excellent coverage of data structures."
          }
        ],
        videoRecommendations: [
          {
            title: "Python Lists, Tuples and Sets",
            channel: "Corey Schafer",
            url: "https://www.youtube.com/watch?v=W8KRzm-HUcc",
            thumbnail: null
          }
        ]
      },
      {
        id: "py-i-2",
        title: "Dictionaries",
        languageId: "python",
        level: "intermediate",
        order: 2,
        durationMinutes: 25,
        type: "concept",
        description: "Key-value data storage — the most powerful and frequently-used Python structure",
        content: `# Dictionaries

Dictionaries store data as key-value pairs. They are one of Python's most powerful and frequently-used data structures.

## Creating Dictionaries

\`\`\`python
person = {
    "name": "Alice",
    "age": 30,
    "email": "alice@example.com"
}
\`\`\`

## Accessing & Modifying

\`\`\`python
# Access
print(person["name"])          # Alice
print(person.get("age"))       # 30
print(person.get("phone", "N/A"))  # N/A (default if missing)

# Modify
person["age"] = 31
person["city"] = "New York"   # add new key

# Delete
del person["email"]
person.pop("city")
\`\`\`

## Iterating

\`\`\`python
for key in person:
    print(key)

for value in person.values():
    print(value)

for key, value in person.items():
    print(f"{key}: {value}")
\`\`\`

## Dictionary Comprehension

\`\`\`python
squares = {x: x**2 for x in range(1, 6)}
# {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}

filtered = {k: v for k, v in squares.items() if v > 4}
# {3: 9, 4: 16, 5: 25}
\`\`\``,
        codeExample: `# Create and use a dictionary
student = {
    "name": "Alice",
    "grades": [90, 85, 92, 88],
    "active": True
}

# Safe access with default
phone = student.get("phone", "Not provided")

# Add and update
student["gpa"] = sum(student["grades"]) / len(student["grades"])

# Iterate items
for key, value in student.items():
    print(f"{key}: {value}")

# Dict comprehension
word_lengths = {word: len(word) for word in ["python", "java", "go"]}
print(word_lengths)`,
        bookRecommendations: [
          {
            title: "Fluent Python",
            author: "Luciano Ramalho",
            url: "https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/",
            description: "Deep coverage of Python data structures including dicts, sets, and their internals."
          }
        ],
        videoRecommendations: [
          {
            title: "Python Dictionaries",
            channel: "Corey Schafer",
            url: "https://www.youtube.com/watch?v=daefaLgNkw0",
            thumbnail: null
          }
        ]
      },
      {
        id: "py-i-3",
        title: "Object-Oriented Programming",
        languageId: "python",
        level: "intermediate",
        order: 3,
        durationMinutes: 45,
        type: "concept",
        description: "Classes, objects, inheritance, and encapsulation in Python",
        content: `# Object-Oriented Programming

OOP organizes code around objects — bundles of data (attributes) and behavior (methods).

## Defining a Class

\`\`\`python
class Dog:
    def __init__(self, name, breed):
        self.name = name
        self.breed = breed
    
    def bark(self):
        return f"{self.name} says: Woof!"
    
    def __str__(self):
        return f"Dog({self.name}, {self.breed})"

rex = Dog("Rex", "German Shepherd")
print(rex.bark())   # Rex says: Woof!
print(rex)          # Dog(Rex, German Shepherd)
\`\`\`

## Inheritance

\`\`\`python
class Animal:
    def __init__(self, name):
        self.name = name
    
    def speak(self):
        raise NotImplementedError

class Dog(Animal):
    def speak(self):
        return "Woof!"

class Cat(Animal):
    def speak(self):
        return "Meow!"

for animal in [Dog("Rex"), Cat("Whiskers")]:
    print(f"{animal.name}: {animal.speak()}")
\`\`\`

## Class vs Instance Attributes

\`\`\`python
class Counter:
    count = 0  # class attribute shared by all instances
    
    def __init__(self):
        Counter.count += 1
        self.id = Counter.count  # instance attribute
\`\`\``,
        codeExample: `class BankAccount:
    interest_rate = 0.02  # class attribute
    
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance
    
    def deposit(self, amount):
        self.balance += amount
        return self.balance
    
    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("Insufficient funds")
        self.balance -= amount
        return self.balance
    
    def __str__(self):
        return f"{self.owner}'s account: \${self.balance:.2f}"

account = BankAccount("Alice", 1000)
account.deposit(500)
account.withdraw(200)
print(account)`,
        bookRecommendations: [
          {
            title: "Python 3 Object-Oriented Programming",
            author: "Dusty Phillips",
            url: "https://www.packtpub.com/product/python-3-object-oriented-programming-third-edition/9781789615852",
            description: "Complete guide to OOP principles in Python with real-world examples."
          }
        ],
        videoRecommendations: [
          {
            title: "Python OOP Tutorial",
            channel: "Corey Schafer",
            url: "https://www.youtube.com/watch?v=ZDa-Z5JzLYM",
            thumbnail: null
          }
        ]
      }
    ]
  },
  {
    id: "python-advanced",
    name: "Advanced",
    order: 3,
    description: "Decorators, generators, async/await, metaclasses, and Python internals",
    lessons: [
      {
        id: "py-a-1",
        title: "Decorators",
        languageId: "python",
        level: "advanced",
        order: 1,
        durationMinutes: 35,
        type: "concept",
        description: "Write and apply decorators to modify function behavior dynamically",
        content: `# Decorators

A decorator is a function that wraps another function to extend or modify its behavior, without changing the original function's code.

## Basic Decorator

\`\`\`python
def my_decorator(func):
    def wrapper(*args, **kwargs):
        print("Before function call")
        result = func(*args, **kwargs)
        print("After function call")
        return result
    return wrapper

@my_decorator
def say_hello(name):
    print(f"Hello, {name}!")

say_hello("Alice")
# Before function call
# Hello, Alice!
# After function call
\`\`\`

## Practical Decorator: Timer

\`\`\`python
import time
import functools

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        end = time.perf_counter()
        print(f"{func.__name__} took {end - start:.4f}s")
        return result
    return wrapper

@timer
def slow_function():
    time.sleep(1)

slow_function()  # slow_function took 1.0012s
\`\`\`

## Decorators with Arguments

\`\`\`python
def repeat(n):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(n):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")  # prints 3 times
\`\`\``,
        codeExample: `import functools
import time

def cache(func):
    """Simple memoization decorator."""
    memo = {}
    @functools.wraps(func)
    def wrapper(*args):
        if args not in memo:
            memo[args] = func(*args)
        return memo[args]
    return wrapper

@cache
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(50))  # instant with caching`,
        bookRecommendations: [
          {
            title: "Python Tricks: The Book",
            author: "Dan Bader",
            url: "https://realpython.com/products/python-tricks-book/",
            description: "Excellent section on decorators, closures, and Python internals."
          }
        ],
        videoRecommendations: [
          {
            title: "Python Decorators",
            channel: "Corey Schafer",
            url: "https://www.youtube.com/watch?v=FsAPt_9Bf3U",
            thumbnail: null
          }
        ]
      },
      {
        id: "py-a-2",
        title: "Generators & Iterators",
        languageId: "python",
        level: "advanced",
        order: 2,
        durationMinutes: 30,
        type: "concept",
        description: "Lazy evaluation with generators, yield, and custom iterators",
        content: `# Generators & Iterators

Generators are a powerful Python feature for working with large datasets efficiently by generating values on-demand.

## Generator Functions

Use \`yield\` instead of \`return\`:

\`\`\`python
def count_up(max_val):
    n = 0
    while n < max_val:
        yield n
        n += 1

for num in count_up(5):
    print(num)   # 0, 1, 2, 3, 4
\`\`\`

## Generator Expressions

Like list comprehensions but lazy:

\`\`\`python
# List comprehension (eager — all in memory)
squares = [x**2 for x in range(1000000)]

# Generator expression (lazy — one at a time)
squares_gen = (x**2 for x in range(1000000))

# Only computes what you ask for
print(next(squares_gen))   # 0
print(next(squares_gen))   # 1
\`\`\`

## Practical Example: Reading Large Files

\`\`\`python
def read_chunks(filename, chunk_size=1024):
    with open(filename, "rb") as f:
        while chunk := f.read(chunk_size):
            yield chunk

for chunk in read_chunks("large_file.bin"):
    process(chunk)  # processes one chunk at a time
\`\`\``,
        codeExample: `def fibonacci_gen():
    """Infinite Fibonacci generator."""
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

# Take first 10 Fibonacci numbers
fib = fibonacci_gen()
first_10 = [next(fib) for _ in range(10)]
print(first_10)

# Generator pipeline
def integers():
    n = 1
    while True:
        yield n
        n += 1

def squares(nums):
    for n in nums:
        yield n ** 2

def take(n, iterable):
    for i, val in enumerate(iterable):
        if i >= n:
            break
        yield val

print(list(take(5, squares(integers()))))`,
        bookRecommendations: [
          {
            title: "Fluent Python",
            author: "Luciano Ramalho",
            url: "https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/",
            description: "Chapters 14-16 cover iterators, generators, and coroutines in depth."
          }
        ],
        videoRecommendations: [
          {
            title: "Python Generators",
            channel: "Corey Schafer",
            url: "https://www.youtube.com/watch?v=bD05uGo_sVI",
            thumbnail: null
          }
        ]
      },
      {
        id: "py-a-3",
        title: "Async/Await & Concurrency",
        languageId: "python",
        level: "advanced",
        order: 3,
        durationMinutes: 40,
        type: "concept",
        description: "Write concurrent Python with asyncio, async/await, and aiohttp",
        content: `# Async/Await & Concurrency

Python's \`asyncio\` library enables writing concurrent code using async/await syntax.

## Basic Async Function

\`\`\`python
import asyncio

async def fetch_data(url):
    print(f"Fetching {url}")
    await asyncio.sleep(1)  # simulates network delay
    return f"Data from {url}"

async def main():
    result = await fetch_data("https://example.com")
    print(result)

asyncio.run(main())
\`\`\`

## Concurrent Execution with gather()

\`\`\`python
async def main():
    # Run 3 fetches concurrently
    results = await asyncio.gather(
        fetch_data("https://api1.example.com"),
        fetch_data("https://api2.example.com"),
        fetch_data("https://api3.example.com"),
    )
    print(results)
\`\`\`

## Async Context Managers

\`\`\`python
import aiohttp

async def fetch_json(url):
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as response:
            return await response.json()
\`\`\``,
        codeExample: `import asyncio
import time

async def task(name, delay):
    print(f"Task {name} started")
    await asyncio.sleep(delay)
    print(f"Task {name} finished after {delay}s")
    return f"Result from {name}"

async def main():
    start = time.time()
    
    # Sequential: would take 1+2+3 = 6 seconds
    # Concurrent: takes only max(1,2,3) = 3 seconds
    results = await asyncio.gather(
        task("A", 1),
        task("B", 2),
        task("C", 3),
    )
    
    elapsed = time.time() - start
    print(f"Completed in {elapsed:.2f}s")
    print(results)

asyncio.run(main())`,
        bookRecommendations: [
          {
            title: "Python Concurrency with asyncio",
            author: "Matthew Fowler",
            url: "https://www.manning.com/books/python-concurrency-with-asyncio",
            description: "Comprehensive guide to async Python programming with practical examples."
          }
        ],
        videoRecommendations: [
          {
            title: "Python Asyncio",
            channel: "ArjanCodes",
            url: "https://www.youtube.com/watch?v=t5Bo1Je9EmE",
            thumbnail: null
          }
        ]
      }
    ]
  }
];

function buildLanguage(
  id: string,
  name: string,
  slug: string,
  description: string,
  icon: string,
  color: string,
  curriculum: CurriculumLevel[]
): LanguageData {
  const totalLessons = curriculum.reduce((sum, level) => sum + level.lessons.length, 0);
  return { id, name, slug, description, icon, color, totalLessons, curriculum };
}

const jsCurriculum: CurriculumLevel[] = [
  {
    id: "js-beginner",
    name: "Beginner",
    order: 1,
    description: "Variables, types, functions, DOM manipulation, and ES6+ syntax",
    lessons: [
      {
        id: "js-b-1",
        title: "JavaScript Fundamentals",
        languageId: "javascript",
        level: "beginner",
        order: 1,
        durationMinutes: 20,
        type: "concept",
        description: "Understand JavaScript's role in the web, how browsers execute it, and basic syntax",
        content: `# JavaScript Fundamentals\n\nJavaScript is the programming language of the web — it runs in every browser and powers interactive web experiences.\n\n## Variables\n\n\`\`\`javascript\nlet name = "Alice";      // block-scoped, reassignable\nconst age = 30;           // block-scoped, constant\nvar old = "avoid this";  // function-scoped, avoid in modern JS\n\`\`\`\n\n## Data Types\n\n\`\`\`javascript\nlet str = "Hello";       // String\nlet num = 42;            // Number\nlet float = 3.14;        // Number (same type)\nlet bool = true;         // Boolean\nlet nothing = null;      // Null\nlet undef = undefined;   // Undefined\nlet obj = {};            // Object\nlet arr = [];            // Array (special object)\n\`\`\`\n\n## console.log\n\n\`\`\`javascript\nconsole.log("Hello, World!");\nconsole.log("Value:", 42);\nconsole.log(\`Template: \${name}\`);\n\`\`\``,
        codeExample: `// Variables
let message = "Hello, JavaScript!";
const PI = 3.14159;

// Template literals
const name = "World";
console.log(\`Hello, \${name}!\`);

// Type checking
console.log(typeof "hello");  // string
console.log(typeof 42);       // number
console.log(typeof true);     // boolean`,
        bookRecommendations: [
          {
            title: "Eloquent JavaScript",
            author: "Marijn Haverbeke",
            url: "https://eloquentjavascript.net",
            description: "Free, comprehensive book on JavaScript programming from basics to advanced topics."
          }
        ],
        videoRecommendations: [
          {
            title: "JavaScript Full Course for Beginners",
            channel: "freeCodeCamp",
            url: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
            thumbnail: null
          }
        ]
      },
      {
        id: "js-b-2",
        title: "Functions & Arrow Functions",
        languageId: "javascript",
        level: "beginner",
        order: 2,
        durationMinutes: 25,
        type: "concept",
        description: "Traditional functions, arrow functions, and closures in JavaScript",
        content: `# Functions & Arrow Functions\n\nJavaScript has multiple ways to define functions, each with its own use case.\n\n## Function Declaration\n\`\`\`javascript\nfunction add(a, b) {\n  return a + b;\n}\n\`\`\`\n\n## Arrow Functions\n\`\`\`javascript\nconst add = (a, b) => a + b;\nconst square = x => x * x;\nconst greet = () => "Hello!";\n\`\`\`\n\n## Closures\n\`\`\`javascript\nfunction counter() {\n  let count = 0;\n  return () => ++count;\n}\nconst increment = counter();\nconsole.log(increment()); // 1\nconsole.log(increment()); // 2\n\`\`\``,
        codeExample: `// Arrow function
const multiply = (a, b) => a * b;

// Higher-order functions
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
const sum = numbers.reduce((acc, n) => acc + n, 0);

console.log(doubled);  // [2, 4, 6, 8, 10]
console.log(evens);    // [2, 4]
console.log(sum);      // 15`,
        bookRecommendations: [
          {
            title: "You Don't Know JS",
            author: "Kyle Simpson",
            url: "https://github.com/getify/You-Dont-Know-JS",
            description: "Free book series. Scope & Closures volume is essential for understanding JS functions."
          }
        ],
        videoRecommendations: [
          {
            title: "JavaScript Arrow Functions",
            channel: "Traversy Media",
            url: "https://www.youtube.com/watch?v=h33Srr5J9nY",
            thumbnail: null
          }
        ]
      }
    ]
  },
  {
    id: "js-intermediate",
    name: "Intermediate",
    order: 2,
    description: "Promises, async/await, classes, modules, and the Event Loop",
    lessons: [
      {
        id: "js-i-1",
        title: "Promises & Async/Await",
        languageId: "javascript",
        level: "intermediate",
        order: 1,
        durationMinutes: 35,
        type: "concept",
        description: "Handling asynchronous operations with Promises, then/catch, and modern async/await syntax",
        content: `# Promises & Async/Await\n\nJavaScript is single-threaded but handles async operations through the Event Loop and Promises.\n\n## Promises\n\`\`\`javascript\nfetch('https://api.example.com/data')\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.error(err));\n\`\`\`\n\n## Async/Await\n\`\`\`javascript\nasync function getData() {\n  try {\n    const res = await fetch('https://api.example.com/data');\n    const data = await res.json();\n    return data;\n  } catch (error) {\n    console.error(error);\n  }\n}\n\`\`\`\n\n## Promise.all\n\`\`\`javascript\nconst [users, posts] = await Promise.all([\n  fetch('/api/users').then(r => r.json()),\n  fetch('/api/posts').then(r => r.json()),\n]);\n\`\`\``,
        codeExample: `async function fetchUserData(userId) {
  try {
    const response = await fetch(\`/api/users/\${userId}\`);
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    const user = await response.json();
    return user;
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw error;
  }
}

// Promise.all for parallel requests
const [users, posts] = await Promise.all([
  fetchUserData(1),
  fetchUserData(2),
]);`,
        bookRecommendations: [
          {
            title: "Eloquent JavaScript",
            author: "Marijn Haverbeke",
            url: "https://eloquentjavascript.net",
            description: "Chapter 11 covers async programming with excellent explanations of Promises."
          }
        ],
        videoRecommendations: [
          {
            title: "Async JavaScript",
            channel: "Traversy Media",
            url: "https://www.youtube.com/watch?v=PoRJizFvM7s",
            thumbnail: null
          }
        ]
      }
    ]
  },
  {
    id: "js-advanced",
    name: "Advanced",
    order: 3,
    description: "Closures in depth, prototypal inheritance, performance optimization, and design patterns",
    lessons: [
      {
        id: "js-a-1",
        title: "The JavaScript Event Loop",
        languageId: "javascript",
        level: "advanced",
        order: 1,
        durationMinutes: 30,
        type: "concept",
        description: "How JavaScript's single-threaded engine handles concurrency through the call stack, event loop, and microtask queue",
        content: `# The JavaScript Event Loop\n\nUnderstanding the Event Loop is essential for writing performant JavaScript and avoiding bugs with async code.\n\n## Call Stack\n\nJavaScript executes in a single-threaded call stack — one function at a time:\n\n\`\`\`javascript\nfunction a() { b(); }\nfunction b() { c(); }\nfunction c() { console.log("c called"); }\na(); // Stack: a -> b -> c -> console.log\n\`\`\`\n\n## Task Queue vs Microtask Queue\n\n\`\`\`javascript\nconsole.log("1");  // synchronous\n\nsetTimeout(() => console.log("2"), 0);  // task queue\n\nPromise.resolve().then(() => console.log("3"));  // microtask queue\n\nconsole.log("4");  // synchronous\n\n// Output: 1, 4, 3, 2\n// Microtasks run before the next task!\n\`\`\``,
        codeExample: `console.log("Start");

setTimeout(() => console.log("Timeout"), 0);

Promise.resolve()
  .then(() => console.log("Promise 1"))
  .then(() => console.log("Promise 2"));

console.log("End");

// Output:
// Start
// End  
// Promise 1
// Promise 2
// Timeout`,
        bookRecommendations: [
          {
            title: "You Don't Know JS: Async & Performance",
            author: "Kyle Simpson",
            url: "https://github.com/getify/You-Dont-Know-JS/blob/2nd-ed/sync-async/README.md",
            description: "Free online book. The definitive guide to async patterns in JavaScript."
          }
        ],
        videoRecommendations: [
          {
            title: "What the heck is the event loop anyway?",
            channel: "JSConf",
            url: "https://www.youtube.com/watch?v=8aGhZQkoFbQ",
            thumbnail: null
          }
        ]
      }
    ]
  }
];

const javaCurriculum: CurriculumLevel[] = [
  {
    id: "java-beginner",
    name: "Beginner",
    order: 1,
    description: "Java syntax, OOP fundamentals, and the JVM",
    lessons: [
      {
        id: "java-b-1",
        title: "Java Basics & Setup",
        languageId: "java",
        level: "beginner",
        order: 1,
        durationMinutes: 25,
        type: "concept",
        description: "Set up Java, understand the JVM, write and compile your first program",
        content: `# Java Basics & Setup\n\nJava is a statically-typed, object-oriented language that runs on the JVM (Java Virtual Machine). It follows the "write once, run anywhere" philosophy.\n\n## Hello World\n\n\`\`\`java\npublic class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}\n\`\`\`\n\n## Compiling and Running\n\n\`\`\`bash\njavac HelloWorld.java   # compile\njava HelloWorld         # run\n\`\`\`\n\n## Variables and Types\n\n\`\`\`java\nint age = 30;\ndouble height = 5.9;\nboolean isActive = true;\nString name = "Alice";  // String is an object, not a primitive\nchar initial = 'A';\n\`\`\``,
        codeExample: `public class Main {
    public static void main(String[] args) {
        // Variables
        String name = "Alice";
        int age = 25;
        double gpa = 3.85;
        boolean isEnrolled = true;
        
        // Output
        System.out.println("Student: " + name);
        System.out.printf("Age: %d, GPA: %.2f%n", age, gpa);
        
        // Type casting
        int x = (int) 9.99;  // 9
        double y = (double) 5;  // 5.0
        System.out.println(x + ", " + y);
    }
}`,
        bookRecommendations: [
          {
            title: "Head First Java",
            author: "Kathy Sierra & Bert Bates",
            url: "https://www.oreilly.com/library/view/head-first-java/0596009208/",
            description: "The most approachable Java book for beginners. Uses visual learning techniques."
          }
        ],
        videoRecommendations: [
          {
            title: "Java Tutorial for Beginners",
            channel: "Programming with Mosh",
            url: "https://www.youtube.com/watch?v=eIrMbAQSU34",
            thumbnail: null
          }
        ]
      }
    ]
  },
  {
    id: "java-intermediate",
    name: "Intermediate",
    order: 2,
    description: "Collections, generics, exceptions, and Java 8+ features",
    lessons: [
      {
        id: "java-i-1",
        title: "Collections Framework",
        languageId: "java",
        level: "intermediate",
        order: 1,
        durationMinutes: 35,
        type: "concept",
        description: "ArrayList, HashMap, LinkedList, and choosing the right collection",
        content: `# Collections Framework\n\nJava's Collections Framework provides data structures for storing and manipulating groups of objects.\n\n## ArrayList\n\n\`\`\`java\nimport java.util.ArrayList;\n\nArrayList<String> fruits = new ArrayList<>();\nfruits.add("Apple");\nfruits.add("Banana");\nfruits.get(0);          // "Apple"\nfruits.size();          // 2\nfruits.remove("Banana");\n\`\`\`\n\n## HashMap\n\n\`\`\`java\nimport java.util.HashMap;\n\nHashMap<String, Integer> scores = new HashMap<>();\nscores.put("Alice", 95);\nscores.put("Bob", 87);\nscores.get("Alice");    // 95\nscores.containsKey("Bob");  // true\n\`\`\``,
        codeExample: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // ArrayList
        List<Integer> numbers = new ArrayList<>(Arrays.asList(5, 2, 8, 1, 9));
        Collections.sort(numbers);
        System.out.println(numbers);  // [1, 2, 5, 8, 9]
        
        // HashMap
        Map<String, Integer> wordCount = new HashMap<>();
        String[] words = {"hello", "world", "hello"};
        for (String word : words) {
            wordCount.merge(word, 1, Integer::sum);
        }
        System.out.println(wordCount);
    }
}`,
        bookRecommendations: [
          {
            title: "Effective Java",
            author: "Joshua Bloch",
            url: "https://www.oreilly.com/library/view/effective-java/9780134686097/",
            description: "The definitive guide to Java best practices. Required reading for every Java developer."
          }
        ],
        videoRecommendations: [
          {
            title: "Java Collections",
            channel: "Amigoscode",
            url: "https://www.youtube.com/watch?v=GdAon80-0KA",
            thumbnail: null
          }
        ]
      }
    ]
  },
  {
    id: "java-advanced",
    name: "Advanced",
    order: 3,
    description: "Streams, functional interfaces, concurrency, and design patterns",
    lessons: [
      {
        id: "java-a-1",
        title: "Java Streams API",
        languageId: "java",
        level: "advanced",
        order: 1,
        durationMinutes: 40,
        type: "concept",
        description: "Process collections with functional-style streams, lambdas, and method references",
        content: `# Java Streams API\n\nStreams allow functional-style operations on collections — filtering, mapping, reducing — in a clean, pipeline syntax.\n\n## Basic Stream Operations\n\n\`\`\`java\nimport java.util.stream.*;\n\nList<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);\n\n// filter + map + collect\nList<Integer> evenSquares = numbers.stream()\n    .filter(n -> n % 2 == 0)\n    .map(n -> n * n)\n    .collect(Collectors.toList());\n// [4, 16, 36, 64, 100]\n\n// reduce\nint sum = numbers.stream()\n    .reduce(0, Integer::sum);\n\`\`\``,
        codeExample: `import java.util.*;
import java.util.stream.*;

public class Main {
    record Person(String name, int age, String city) {}
    
    public static void main(String[] args) {
        var people = List.of(
            new Person("Alice", 30, "NYC"),
            new Person("Bob", 25, "LA"),
            new Person("Charlie", 35, "NYC")
        );
        
        // Group by city
        var byCity = people.stream()
            .collect(Collectors.groupingBy(Person::city));
        
        // Average age
        double avgAge = people.stream()
            .mapToInt(Person::age)
            .average()
            .orElse(0);
        
        System.out.println("By city: " + byCity);
        System.out.printf("Avg age: %.1f%n", avgAge);
    }
}`,
        bookRecommendations: [
          {
            title: "Modern Java in Action",
            author: "Raoul-Gabriel Urma",
            url: "https://www.manning.com/books/modern-java-in-action",
            description: "Covers lambdas, streams, and Java 9-17 features comprehensively."
          }
        ],
        videoRecommendations: [
          {
            title: "Java Streams Tutorial",
            channel: "Amigoscode",
            url: "https://www.youtube.com/watch?v=Q93lQ84v7dI",
            thumbnail: null
          }
        ]
      }
    ]
  }
];

const cCurriculum: CurriculumLevel[] = [
  {
    id: "c-beginner",
    name: "Beginner",
    order: 1,
    description: "C syntax, pointers, memory management, and the compilation process",
    lessons: [
      {
        id: "c-b-1",
        title: "C Fundamentals",
        languageId: "c",
        level: "beginner",
        order: 1,
        durationMinutes: 30,
        type: "concept",
        description: "Understand C's place in computing, compilation, and basic syntax",
        content: `# C Fundamentals\n\nC is the foundation of modern computing — operating systems, embedded systems, and performance-critical software are written in C. Learning C gives you deep understanding of how computers actually work.\n\n## Hello World\n\n\`\`\`c\n#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}\n\`\`\`\n\n## Variables and Types\n\n\`\`\`c\nint age = 25;           // 4 bytes\nfloat pi = 3.14f;       // 4 bytes\ndouble precise = 3.14159265; // 8 bytes\nchar letter = 'A';      // 1 byte\n\`\`\`\n\n## printf Format Specifiers\n\n\`\`\`c\nprintf("%d\\n", 42);        // integer\nprintf("%f\\n", 3.14);      // float\nprintf("%s\\n", "hello");   // string\nprintf("%c\\n", 'A');       // char\nprintf("%p\\n", &var);      // pointer address\n\`\`\``,
        codeExample: `#include <stdio.h>

int main() {
    int x = 10;
    float y = 3.14f;
    char grade = 'A';
    
    printf("Integer: %d\\n", x);
    printf("Float: %.2f\\n", y);
    printf("Char: %c\\n", grade);
    
    // Arithmetic
    int sum = x + 5;
    int product = x * 3;
    printf("Sum: %d, Product: %d\\n", sum, product);
    
    return 0;
}`,
        bookRecommendations: [
          {
            title: "The C Programming Language",
            author: "Brian Kernighan & Dennis Ritchie",
            url: "https://www.amazon.com/Programming-Language-2nd-Brian-Kernighan/dp/0131103628",
            description: "The original C book by C's creators. Dense but essential reading for serious C programmers."
          }
        ],
        videoRecommendations: [
          {
            title: "C Programming Tutorial for Beginners",
            channel: "freeCodeCamp",
            url: "https://www.youtube.com/watch?v=KJgsSFOSQv0",
            thumbnail: null
          }
        ]
      }
    ]
  },
  {
    id: "c-intermediate",
    name: "Intermediate",
    order: 2,
    description: "Pointers, arrays, structs, dynamic memory allocation",
    lessons: [
      {
        id: "c-i-1",
        title: "Pointers & Memory",
        languageId: "c",
        level: "intermediate",
        order: 1,
        durationMinutes: 45,
        type: "concept",
        description: "Understand pointers, memory addresses, and dynamic allocation with malloc/free",
        content: `# Pointers & Memory\n\nPointers are variables that store memory addresses. They're what makes C both powerful and dangerous.\n\n## Pointer Basics\n\n\`\`\`c\nint x = 42;\nint *ptr = &x;   // ptr holds the address of x\n\nprintf("%d\\n", x);    // 42 (value)\nprintf("%p\\n", ptr);  // 0x... (address)\nprintf("%d\\n", *ptr); // 42 (dereferenced value)\n\n*ptr = 100;   // modifies x through the pointer\nprintf("%d\\n", x);  // 100\n\`\`\`\n\n## Dynamic Memory\n\n\`\`\`c\n#include <stdlib.h>\n\nint *arr = malloc(5 * sizeof(int));  // allocate 5 ints\nif (arr == NULL) { /* handle error */ }\n\nfor (int i = 0; i < 5; i++) arr[i] = i * i;\n\nfree(arr);  // MUST free to prevent memory leaks\narr = NULL; // good practice\n\`\`\``,
        codeExample: `#include <stdio.h>
#include <stdlib.h>

int main() {
    // Pointer basics
    int x = 10;
    int *p = &x;
    printf("x = %d, address = %p\\n", x, (void*)p);
    
    *p = 20;  // modify x through pointer
    printf("x is now %d\\n", x);
    
    // Dynamic array
    int n = 5;
    int *arr = malloc(n * sizeof(int));
    
    for (int i = 0; i < n; i++) arr[i] = i * i;
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
    
    free(arr);
    return 0;
}`,
        bookRecommendations: [
          {
            title: "C Programming: A Modern Approach",
            author: "K.N. King",
            url: "https://wwnorton.com/books/C-Programming/",
            description: "Clear and comprehensive C textbook. Best modern introduction to C programming."
          }
        ],
        videoRecommendations: [
          {
            title: "Pointers in C",
            channel: "freeCodeCamp",
            url: "https://www.youtube.com/watch?v=zuegQmMdy8M",
            thumbnail: null
          }
        ]
      }
    ]
  },
  {
    id: "c-advanced",
    name: "Advanced",
    order: 3,
    description: "Bitwise operations, file I/O, data structures, and system programming",
    lessons: [
      {
        id: "c-a-1",
        title: "Data Structures in C",
        languageId: "c",
        level: "advanced",
        order: 1,
        durationMinutes: 50,
        type: "concept",
        description: "Implement linked lists, stacks, queues, and trees from scratch in C",
        content: `# Data Structures in C\n\nBuilding data structures from scratch in C teaches you how they work at the memory level.\n\n## Linked List\n\n\`\`\`c\n#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node *next;\n} Node;\n\nNode* create_node(int data) {\n    Node *node = malloc(sizeof(Node));\n    node->data = data;\n    node->next = NULL;\n    return node;\n}\n\nvoid push_front(Node **head, int data) {\n    Node *node = create_node(data);\n    node->next = *head;\n    *head = node;\n}\n\`\`\``,
        codeExample: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int value;
    struct Node *next;
} Node;

Node* new_node(int val) {
    Node *n = malloc(sizeof(Node));
    n->value = val;
    n->next = NULL;
    return n;
}

void print_list(Node *head) {
    while (head) {
        printf("%d -> ", head->value);
        head = head->next;
    }
    printf("NULL\\n");
}

int main() {
    Node *head = NULL;
    for (int i = 5; i >= 1; i--) {
        Node *n = new_node(i);
        n->next = head;
        head = n;
    }
    print_list(head);
    return 0;
}`,
        bookRecommendations: [
          {
            title: "The C Programming Language",
            author: "Brian Kernighan & Dennis Ritchie",
            url: "https://www.amazon.com/Programming-Language-2nd-Brian-Kernighan/dp/0131103628",
            description: "Chapter 6 covers data structures. Essential reading."
          }
        ],
        videoRecommendations: [
          {
            title: "Data Structures in C",
            channel: "Jenny's Lectures CS IT",
            url: "https://www.youtube.com/watch?v=AT14lCXuMKI",
            thumbnail: null
          }
        ]
      }
    ]
  }
];

const cppCurriculum: CurriculumLevel[] = [
  {
    id: "cpp-beginner",
    name: "Beginner",
    order: 1,
    description: "C++ syntax, classes, STL basics, and modern C++ features",
    lessons: [
      {
        id: "cpp-b-1",
        title: "C++ Fundamentals",
        languageId: "cpp",
        level: "beginner",
        order: 1,
        durationMinutes: 25,
        type: "concept",
        description: "C++ as an extension of C, namespaces, cin/cout, and type system",
        content: `# C++ Fundamentals\n\nC++ extends C with object-oriented features, templates, and the Standard Template Library (STL).\n\n## Hello World\n\n\`\`\`cpp\n#include <iostream>\n\nint main() {\n    std::cout << "Hello, World!" << std::endl;\n    return 0;\n}\n\`\`\`\n\n## With using namespace\n\n\`\`\`cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n    string name;\n    cout << "Enter name: ";\n    cin >> name;\n    cout << "Hello, " << name << "!" << endl;\n    return 0;\n}\n\`\`\`\n\n## auto keyword\n\n\`\`\`cpp\nauto x = 42;        // int\nauto y = 3.14;      // double\nauto s = "hello";   // const char*\nauto str = string("hello");  // std::string\n\`\`\``,
        codeExample: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string name = "Alice";
    int age = 25;
    double gpa = 3.85;
    
    cout << "Name: " << name << endl;
    cout << "Age: " << age << endl;
    
    // Auto deduction
    auto pi = 3.14159;
    auto greeting = "Hello, " + name + "!";
    
    cout << greeting << endl;
    cout << "Pi: " << pi << endl;
    
    return 0;
}`,
        bookRecommendations: [
          {
            title: "A Tour of C++",
            author: "Bjarne Stroustrup",
            url: "https://www.stroustrup.com/tour3.html",
            description: "By C++'s creator — a concise overview of modern C++ for experienced programmers."
          }
        ],
        videoRecommendations: [
          {
            title: "C++ Tutorial for Beginners",
            channel: "freeCodeCamp",
            url: "https://www.youtube.com/watch?v=vLnPwxZdW4Y",
            thumbnail: null
          }
        ]
      }
    ]
  },
  {
    id: "cpp-intermediate",
    name: "Intermediate",
    order: 2,
    description: "Templates, STL containers, smart pointers, and move semantics",
    lessons: [
      {
        id: "cpp-i-1",
        title: "STL Containers",
        languageId: "cpp",
        level: "intermediate",
        order: 1,
        durationMinutes: 35,
        type: "concept",
        description: "vector, map, set, unordered_map — the backbone of C++ data manipulation",
        content: `# STL Containers\n\nThe Standard Template Library provides efficient, generic containers.\n\n## Vector\n\n\`\`\`cpp\n#include <vector>\nvector<int> nums = {1, 2, 3, 4, 5};\nnums.push_back(6);\nnums.size();       // 6\nnums.at(0);        // 1 (bounds-checked)\nnums[0];           // 1 (no bounds check)\n\`\`\`\n\n## Map and Unordered_map\n\n\`\`\`cpp\n#include <map>\n#include <unordered_map>\n\nmap<string, int> ordered;         // O(log n)\nunordered_map<string, int> hash;  // O(1) average\n\nhash["alice"] = 95;\nhash["bob"] = 87;\ncout << hash["alice"] << endl;\n\`\`\``,
        codeExample: `#include <iostream>
#include <vector>
#include <algorithm>
#include <map>
using namespace std;

int main() {
    vector<int> v = {5, 3, 1, 4, 2};
    sort(v.begin(), v.end());
    
    for (int x : v) cout << x << " ";
    cout << endl;
    
    // Map (sorted by key)
    map<string, int> scores;
    scores["Alice"] = 95;
    scores["Bob"] = 87;
    
    for (const auto& [name, score] : scores) {
        cout << name << ": " << score << endl;
    }
    
    return 0;
}`,
        bookRecommendations: [
          {
            title: "Effective Modern C++",
            author: "Scott Meyers",
            url: "https://www.oreilly.com/library/view/effective-modern-c/9781491908419/",
            description: "42 ways to improve your C++11/14 code. Essential for intermediate C++ developers."
          }
        ],
        videoRecommendations: [
          {
            title: "C++ STL Tutorial",
            channel: "The Cherno",
            url: "https://www.youtube.com/watch?v=PNnkS1DYZ-Q",
            thumbnail: null
          }
        ]
      }
    ]
  },
  {
    id: "cpp-advanced",
    name: "Advanced",
    order: 3,
    description: "Templates metaprogramming, RAII, move semantics, and modern C++20 features",
    lessons: [
      {
        id: "cpp-a-1",
        title: "Smart Pointers",
        languageId: "cpp",
        level: "advanced",
        order: 1,
        durationMinutes: 35,
        type: "concept",
        description: "unique_ptr, shared_ptr, weak_ptr — modern C++ memory management without manual free()",
        content: `# Smart Pointers\n\nSmart pointers are RAII wrappers that automatically manage memory, preventing leaks.\n\n## unique_ptr\n\nExclusive ownership — exactly one owner at a time:\n\n\`\`\`cpp\n#include <memory>\n\nauto ptr = make_unique<int>(42);\ncout << *ptr << endl;   // 42\n// Automatically deleted when ptr goes out of scope\n\nunique_ptr<int> ptr2 = move(ptr);  // transfer ownership\n// ptr is now null\n\`\`\`\n\n## shared_ptr\n\nShared ownership — reference counted:\n\n\`\`\`cpp\nauto p1 = make_shared<string>("hello");\nauto p2 = p1;  // both own the string\ncout << p1.use_count();  // 2\n\`\`\``,
        codeExample: `#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Resource {
    int id;
    Resource(int id) : id(id) {
        cout << "Resource " << id << " created" << endl;
    }
    ~Resource() {
        cout << "Resource " << id << " destroyed" << endl;
    }
};

int main() {
    vector<unique_ptr<Resource>> resources;
    
    for (int i = 1; i <= 3; i++) {
        resources.push_back(make_unique<Resource>(i));
    }
    
    cout << "Resources alive: " << resources.size() << endl;
    
    resources.clear();  // all destroyed automatically
    cout << "After clear" << endl;
    
    return 0;
}`,
        bookRecommendations: [
          {
            title: "Effective Modern C++",
            author: "Scott Meyers",
            url: "https://www.oreilly.com/library/view/effective-modern-c/9781491908419/",
            description: "Items 18-22 cover smart pointers thoroughly. Required reading."
          }
        ],
        videoRecommendations: [
          {
            title: "Smart Pointers in C++",
            channel: "The Cherno",
            url: "https://www.youtube.com/watch?v=UOB7-B2MfwA",
            thumbnail: null
          }
        ]
      }
    ]
  }
];

export const LANGUAGES: LanguageData[] = [
  buildLanguage("python", "Python", "python", "The most beginner-friendly language, dominant in AI, data science, automation, and web backends. Clean syntax, massive ecosystem.", "🐍", "#3776AB", pythonCurriculum),
  buildLanguage("javascript", "JavaScript", "javascript", "The language of the web. Runs in every browser and on servers via Node.js. Essential for web development, full-stack, and modern apps.", "⚡", "#F7DF1E", jsCurriculum),
  buildLanguage("java", "Java", "java", "Enterprise-grade language powering Android apps, banking systems, and large-scale backends. Strong typing and robust ecosystem.", "☕", "#ED8B00", javaCurriculum),
  buildLanguage("c", "C", "c", "The foundation of computing. Operating systems, embedded systems, and performance-critical applications are built with C. Teaches how computers really work.", "⚙", "#A8B9CC", cCurriculum),
  buildLanguage("cpp", "C++", "cpp", "C with superpowers. Game engines, high-frequency trading, browsers, and systems programming. Power and performance without compromise.", "🔧", "#00599C", cppCurriculum),
];

export function getLanguage(id: string): LanguageData | undefined {
  return LANGUAGES.find(l => l.id === id);
}

export function getLesson(lessonId: string): LessonContent | undefined {
  for (const lang of LANGUAGES) {
    for (const level of lang.curriculum) {
      for (const lesson of level.lessons) {
        if (lesson.id === lessonId) return lesson;
      }
    }
  }
  return undefined;
}

export const ASSESSMENT_QUESTIONS: Record<string, Array<{
  id: string;
  question: string;
  options: string[];
  scores: number[];
}>> = {
  python: [
    {
      id: "py-q1",
      question: "How comfortable are you with Python's basic syntax (variables, print, if/else)?",
      options: ["Never used Python before", "I've done a few tutorials", "I can write simple scripts", "I use Python regularly for projects"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "py-q2",
      question: "Have you worked with Python's data structures (lists, dicts, sets)?",
      options: ["Not really", "I know what they are but rarely use them", "I use them comfortably", "I can explain their internals and time complexity"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "py-q3",
      question: "What is a list comprehension?",
      options: ["I don't know", "I've heard of it but can't write one", "I can write basic ones like [x**2 for x in range(10)]", "I use them with filters and nested comprehensions regularly"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "py-q4",
      question: "Do you understand decorators and generators?",
      options: ["No idea", "I know what they are in theory", "I've used them but don't fully understand them", "I can implement custom decorators and generator pipelines"],
      scores: [0, 1, 2, 3]
    }
  ],
  javascript: [
    {
      id: "js-q1",
      question: "How familiar are you with JavaScript basics (variables, functions, DOM)?",
      options: ["Brand new to JavaScript", "Done a few web tutorials", "Can build basic web pages", "Build real apps with JS regularly"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "js-q2",
      question: "Do you understand async JavaScript (callbacks, Promises, async/await)?",
      options: ["Not at all", "Heard of Promises but they confuse me", "Can use async/await but struggle with error handling", "Comfortable with async patterns including Promise.all"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "js-q3",
      question: "What is a closure in JavaScript?",
      options: ["Don't know", "A function inside another function", "A function that remembers its outer scope variables", "I can explain the full scope chain and practical uses"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "js-q4",
      question: "Have you used modern JS frameworks (React, Vue, etc.)?",
      options: ["No", "Tried tutorials but didn't build anything real", "Built projects with one framework", "Proficient in multiple frameworks"],
      scores: [0, 1, 2, 3]
    }
  ],
  java: [
    {
      id: "java-q1",
      question: "How much Java have you written?",
      options: ["None", "A few basic programs", "Used it in a course or project", "Used professionally or for large projects"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "java-q2",
      question: "Do you understand Object-Oriented Programming concepts (inheritance, polymorphism)?",
      options: ["Not yet", "Know the terms but fuzzy on implementation", "Can implement them in Java", "Can design class hierarchies and explain the trade-offs"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "java-q3",
      question: "Have you used Java Collections (ArrayList, HashMap)?",
      options: ["No", "Know about them but rarely use them", "Use them regularly", "Know internal implementations and can choose the right one for performance"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "java-q4",
      question: "Have you used Java 8+ features (streams, lambdas, Optional)?",
      options: ["No, I know older Java", "Seen them but don't write them", "Use them in projects", "Write functional-style Java with streams and method references fluently"],
      scores: [0, 1, 2, 3]
    }
  ],
  c: [
    {
      id: "c-q1",
      question: "How much experience do you have with C programming?",
      options: ["Never written C", "Completed an intro tutorial", "Written programs for a course", "Use C for systems/embedded work"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "c-q2",
      question: "Do you understand pointers in C?",
      options: ["Pointers scare me", "I understand what they are conceptually", "I can use pointers but sometimes get confused", "Comfortable with pointer arithmetic and double pointers"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "c-q3",
      question: "Have you managed memory manually with malloc/free?",
      options: ["No", "Done it in exercises but always had memory leaks", "Can write correct memory management with some effort", "Write leak-free code and understand valgrind"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "c-q4",
      question: "Have you implemented data structures in C (linked list, stack, tree)?",
      options: ["No", "Tried but got stuck", "Implemented them for coursework", "Built and optimized custom data structures in C"],
      scores: [0, 1, 2, 3]
    }
  ],
  cpp: [
    {
      id: "cpp-q1",
      question: "What is your C++ experience level?",
      options: ["Never used C++", "Know C syntax but not C++ features", "Built projects with C++", "Experienced with modern C++ (C++11 and later)"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "cpp-q2",
      question: "Do you understand C++ classes, constructors, and destructors?",
      options: ["No", "Understand the basics", "Can implement them including copy/move", "Understand rule of 5 and resource management"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "cpp-q3",
      question: "Are you familiar with C++ templates?",
      options: ["No", "Used template containers (vector, map) but don't write my own", "Can write basic function and class templates", "Write variadic templates and template metaprogramming"],
      scores: [0, 1, 2, 3]
    },
    {
      id: "cpp-q4",
      question: "Do you use smart pointers (unique_ptr, shared_ptr)?",
      options: ["No, I use raw pointers", "Know about them but default to raw pointers", "Use them but sometimes unsure which to choose", "Default to smart pointers and understand ownership semantics"],
      scores: [0, 1, 2, 3]
    }
  ]
};
