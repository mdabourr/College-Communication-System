# 🔀 Data Flow Diagram (Level 0) — College Communication System

<p align="center">
  <img src="DFD LVL0.drawio.png" alt="College Communication System DFD Level 0" width="85%">
</p>

<p align="center">
  <b>College Communication System (CCS)</b><br>
  Data Flow Diagram | System Context & External Data Exchange
</p>

---

## 📌 Overview

The Data Flow Diagram (DFD) Level 0 provides a high-level representation of the College Communication System (CCS), illustrating the system as a single main process and showing how data is exchanged between the system and its external entities.

It focuses on the major inputs and outputs exchanged with Students, Professors, Administrators, and the College Mail Server.

## 🎯 Diagram Objectives

- Represent the system at a high level.
- Identify external entities interacting with the system.
- Illustrate incoming and outgoing data flows.
- Clarify communication between the system and external services.
- Define the system's overall data exchange boundaries.

## 👥 External Entities

### 1. 🎓 Student
Interacts with the system by providing:
- Registration and login information.
- Read status and questions.
- Search requests.
- Files and attachments.

Receives:
- Announcements.
- Grades and alerts.
- Course information.
- Messages and attachments.

### 2. 👨‍🏫 Professor
Interacts with the system by providing:
- Login requests.
- Course notices and replies.
- Grades and attachments.
- Teaching-related information.

Receives:
- Enrolled rosters.
- Questions and alerts.
- Teaching warnings.

### 3. 🛡️ Administrator
Interacts with the system by providing:
- Account and role management data.
- Course and enrollment information.
- Department and calendar updates.
- College notices.

Receives:
- Activity logs.
- Monthly reports.
- Alerts and system status information.

### 4. 📧 College Mail Server
Exchanges email-related information with the system through:
- Confirmation and password reset emails.
- SMTP delivery status.

## ⚙️ Main System Process

### Process 0.0 — College Communication System

The central process represents the entire CCS application, handling incoming requests, processing information, and returning the appropriate data to external entities.

## 🔄 Data Flow Breakdown

| Data Flow | Direction | Description |
|---|---|---|
| Student Requests | Student → CCS | Registration, login, read status, questions, search, and files. |
| Student Responses | CCS → Student | Announcements, grades, alerts, courses, messages, and attachments. |
| Professor Requests | Professor → CCS | Login, course notices, grades, replies, and attachments. |
| Professor Responses | CCS → Professor | Enrolled rosters, questions, alerts, and teaching warnings. |
| Administrator Requests | Administrator → CCS | Accounts, roles, courses, enrollments, departments, calendar, and college notices. |
| Administrator Responses | CCS → Administrator | Activity logs, monthly reports, alerts, and system status. |
| Email Requests | CCS → College Mail Server | Confirmation and password reset emails. |
| Email Status | College Mail Server → CCS | SMTP delivery status. |

## 📁 Files Included

| File | Description |
|---|---|
| `DFD LVL0.drawio.html` | Browser-viewable HTML version of the diagram. |
| `DFD LVL0.drawio.png` | Static PNG representation of the diagram. |
| `README.md` | Documentation of the system context and data flows. |

## 🛠️ Tools & Technologies

- **Draw.io (diagrams.net):** Diagram design.
- **DFD:** Data Flow Diagram modeling.
- **HTML:** Browser-based representation.
- **PNG:** Static image export.

## 📖 DFD Notation

- **Process:** Represents an operation that processes incoming data and produces outgoing data.
- **External Entity:** Represents an external user or system interacting with the application.
- **Data Flow:** Represents the movement of information between entities and the main process.
- **System Boundary:** Defines the scope of the College Communication System.

---

<p align="center">
  <b>College Communication System</b><br>
  Software Engineering Project
</p>
