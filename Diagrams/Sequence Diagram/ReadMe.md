# 🔁 Sequence Diagram — College Communication System

<p align="center">
  <img src="Sequence.drawio.png" alt="College Communication System Sequence Diagram" width="95%">
</p>

<p align="center">
  <b>College Communication System (CCS)</b><br>
  UML Behavioral Diagram | Interaction Flow & Message Exchange
</p>

---

## 📌 Overview

The Sequence Diagram illustrates the interaction flow between the Student, Web Interface, Authentication & Logic Layer, Relational Database, and College Mail Server.

It demonstrates the sequence of messages and operations involved in account registration, email confirmation, authentication, session creation, and sending messages with file attachments.

The diagram focuses on the order of interactions between the system components over time.

## 🎯 Diagram Objectives

- Represent interactions between system components.
- Illustrate the registration and authentication processes.
- Show communication with the database and external mail server.
- Demonstrate message transmission and attachment validation.
- Clarify the order of requests, responses, and system operations.

## 👥 Participants

| Participant | Responsibility |
|---|---|
| 🎓 Student | Initiates registration, login, and messaging operations. |
| 🌐 Web Interface (HTTPS) | Receives user input and sends requests to the backend. |
| ⚙️ Auth & Logic Layer | Processes requests, validates credentials, and manages business logic. |
| 🗄️ Relational Database (MySQL/PostgreSQL) | Stores account information, messages, and related records. |
| 📧 College Mail Server | Delivers email confirmation and account-related messages. |

## ⚙️ Interaction Breakdown

### 1. Account Registration
1. The Student submits their name, college email, and password.
2. The Web Interface sends a `POST /register` request.
3. The Auth & Logic Layer saves the account in the database.
4. The account is initially created with the Student role and Pending status.
5. The system stores the password in hashed form.
6. A confirmation link is sent through the College Mail Server.
7. The Student receives the confirmation email.

### 2. Email Confirmation
1. The Student clicks the confirmation link.
2. The Web Interface sends a `GET /confirm?token=...` request.
3. The Auth & Logic Layer validates the confirmation request.
4. The account status is updated to Active.

### 3. User Authentication
1. The Student enters their email and password.
2. The Web Interface sends a `POST /login` request.
3. The Auth & Logic Layer verifies the credentials.
4. The system checks the failed login attempts (less than five).
5. The database returns the user validation result.
6. The system records the login event.
7. A session with a 30-minute timeout is created.

### 4. Direct Messaging & Attachments
1. The Student selects a Course Professor.
2. The Student enters a message and attaches a file.
3. The Web Interface sends a `POST /messages` request.
4. The system validates the attachment size (up to 25 MB).
5. The message and attachment metadata are saved.
6. A notification is created for the Professor.
7. The system returns a message-sent confirmation.

## 🔐 Important System Rules

| Rule | Description |
|---|---|
| Password Storage | Passwords are stored in hashed form. |
| Account Activation | Email confirmation is required before account activation. |
| Login Attempts | The system checks whether failed attempts are below five. |
| Session Timeout | A 30-minute session timeout is configured. |
| Attachment Limit | The diagram specifies a maximum attachment size of 25 MB. |

## 📁 Files Included

| File | Description |
|---|---|
| `Sequence.drawio.html` | Browser-viewable HTML version of the diagram. |
| `Sequence.drawio.png` | Static PNG representation of the diagram. |
| `README.md` | Documentation of participants and interaction sequences. |

## 🛠️ Tools & Technologies

- **Draw.io (diagrams.net):** Diagram design.
- **UML:** Sequence Diagram notation.
- **HTTPS:** Secure communication between the Student and Web Interface.
- **Relational Database:** MySQL/PostgreSQL.
- **HTML:** Browser-based representation.
- **PNG:** Static image export.

## 📖 UML Notation

- **Actor:** Represents an external user interacting with the system.
- **Lifeline:** Represents a participant throughout the interaction.
- **Message:** Represents communication between participants.
- **Activation:** Represents the period in which a participant performs an operation.
- **Return Message:** Represents a response from a participant.

---

<p align="center">
  <b>College Communication System</b><br>
  Software Engineering Project
</p>
