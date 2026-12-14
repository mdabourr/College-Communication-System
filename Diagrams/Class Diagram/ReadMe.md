# 🧩 Class Diagram — College Communication System

<p align="center">
  <img src="Class.drawio.png" alt="College Communication System Class Diagram" width="30%">
</p>

<p align="center">
  <b>College Communication System (CCS)</b><br>
  UML Structural Diagram | Classes, Attributes & Relationships
</p>

---

## 📌 Overview

The Class Diagram represents the structural design of the College Communication System (CCS), illustrating the main classes, their attributes, operations, and relationships.

It provides a logical representation of the system's data model and object-oriented structure, helping define how different components interact and relate to one another.

## 🎯 Diagram Objectives

- Identify the main classes of the system.
- Define class attributes and operations.
- Represent relationships between system entities.
- Organize academic, administrative, and communication data.
- Provide a structural foundation for system implementation.

## 🏗️ Class Breakdown

The diagram contains the following main classes:

| Class | Responsibility |
|---|---|
| `User` | Stores user information, credentials, roles, account status, and authentication operations. |
| `Department` | Represents academic departments within the college. |
| `Program` | Stores academic program information and its associated department. |
| `Course` | Represents courses, including codes, titles, credit hours, semesters, and archive status. |
| `Enrollment` | Represents student enrollment records and associated grades. |
| `AcademicCalendar` | Manages semester names, academic dates, and important calendar events. |
| `Announcement` | Stores announcements, their content, priority, publishing dates, and archive status. |
| `Notification` | Manages user notifications and their read status. |
| `Message` | Represents direct messages exchanged between users. |
| `Attachment` | Stores file information and provides file validation and download authorization operations. |
| `ActivityLog` | Records system activities and supports monthly report generation. |

## 🔗 Class Relationships

The diagram illustrates relationships between the system's classes, including:

- **User & ActivityLog:** Records user-related activities.
- **User & Notification:** Associates users with their notifications.
- **User & Course:** Represents teaching and course-related associations.
- **User & Enrollment:** Connects users with enrollment records.
- **User & Message:** Represents sending and receiving messages.
- **Department & Program:** Represents departmental program organization.
- **Program & Course:** Connects academic programs with courses.
- **Course & Enrollment:** Associates courses with student enrollment records.
- **Course & Announcement:** Connects courses with their announcements.
- **AcademicCalendar:** Provides academic week and date information.
- **Message & Attachment:** Represents files included with messages.
- **Announcement & Attachment:** Supports attachments associated with announcements.

## ⚙️ Structural Components

### Attributes
Each class contains attributes representing its stored data, such as IDs, names, statuses, timestamps, and academic information.

### Operations
Classes define operations responsible for system behavior, such as:
- `register()`
- `login()`
- `resetPassword()`
- `updateProfile()`
- `updateGrade()`
- `publish()`
- `edit()`
- `archive()`
- `send()`
- `markRead()`
- `recordAction()`

## 📁 Files Included

| File | Description |
|---|---|
| `Class.drawio.html` | Browser-viewable HTML version of the diagram. |
| `Class.drawio.png` | Static PNG representation of the diagram. |
| `README.md` | Documentation of the system's classes and relationships. |

## 🛠️ Tools & Technologies

- **Draw.io (diagrams.net):** Diagram design.
- **UML:** Class Diagram notation.
- **Object-Oriented Modeling:** Classes, attributes, operations, and associations.
- **HTML:** Browser-based representation.
- **PNG:** Static image export.

## 📖 UML Notation

- **Class:** Represents a system entity or object type.
- **Attributes:** Define the data stored within a class.
- **Operations:** Define the behaviors and functions of a class.
- **Association:** Represents a relationship between classes.

---

<p align="center">
  <b>College Communication System</b><br>
  Software Engineering Project
</p>
