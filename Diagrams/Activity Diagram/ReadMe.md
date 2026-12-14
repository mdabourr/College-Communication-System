# 🔄 Activity Diagram — College Communication System

<p align="center">
  <img src="Activity.drawio.png" alt="College Communication System Activity Diagram" width="85%">
</p>

<p align="center">
  <b>College Communication System (CCS)</b><br>
  UML Behavioral Diagram | System Workflow & User Activities
</p>

---

## 📌 Overview

The **Activity Diagram** illustrates the overall workflow of the College Communication System (CCS), describing how users interact with the system from authentication to accessing their role-specific dashboards and performing their respective activities.

It provides a visual representation of the system's operational logic, decision points, and alternative workflows.

## 🎯 Diagram Objectives

- Visualize the system's overall workflow.
- Represent the authentication and authorization processes.
- Identify decision points and alternative execution paths.
- Illustrate role-based navigation and user activities.
- Clarify session management and account security mechanisms.

## ⚙️ Workflow Breakdown

The diagram covers the following major processes:

### 1. Authentication & Account Management
- Accessing the CCS Web Application through HTTPS.
- Checking whether an account already exists.
- Registering using a college email.
- Logging in using email and password.
- Password recovery through a single-use email link.
- Validating user credentials and account status.

### 2. Security & Access Control
- Handling invalid credentials.
- Managing failed login attempts.
- Locking accounts when necessary.
- Identifying the user's role.
- Redirecting users to their corresponding dashboards.

### 3. Role-Based Dashboards

| User Role | Main Activities |
|---|---|
| 🎓 Student | View enrolled courses, announcements, grades, notifications, and professor messages. |
| 👨‍🏫 Professor | View assigned courses, manage student grades, publish announcements, and communicate with students. |
| 🛡️ Administrator | Manage users, roles, courses, departments, programs, and college announcements. |

### 4. Session Management
- Monitoring user inactivity.
- Handling manual logout.
- Terminating sessions after 30 minutes of inactivity.

## 📁 Files Included

| File | Description |
|---|---|
| `Activity.drawio.html` | HTML version of the diagram for browser-based viewing. |
| `Activity.drawio.png` | PNG version for quick viewing and documentation. |
| `README.md` | Documentation explaining the diagram and its workflow. |

## 🛠️ Tools & Technologies

- **diagrams.net (Draw.io):** Diagram design and modeling.
- **UML:** Unified Modeling Language.
- **HTML:** Browser-based diagram representation.
- **PNG:** Static diagram export format.

## 📖 UML Notation

The diagram uses standard UML Activity Diagram elements:

- **Initial Node:** Represents the starting point of the workflow.
- **Activity / Action:** Represents an operation performed by the user or system.
- **Decision Node:** Represents conditional branching based on specific conditions.
- **Control Flow:** Represents the execution sequence between activities.
- **Final Node:** Represents the termination of a workflow.

---

<p align="center">
  <b>College Communication System</b><br>
  Software Engineering Project
</p>

<p align="center">
  <i>Designed to visualize system behavior, workflows, and user interactions.</i>
</p>
