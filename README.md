<h1 align="center">
  <img src="GUI/Logos/logo.png" width="56" align="absmiddle" alt="CCS logo">
  College Communication System
</h1>

<h3 align="center">Every notice, every class, one place.</h3>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0-2B2D8C" alt="Version 1.0">
  <img src="https://img.shields.io/badge/status-prototype-6B7280" alt="Prototype">
  <img src="https://img.shields.io/badge/license-MIT-F5A524" alt="MIT license">
  <img src="https://img.shields.io/badge/HTML%20%7C%20CSS%20%7C%20JavaScript-333333" alt="HTML, CSS, JavaScript">
</p>

<p align="center">
  <a href="#-overview">Overview</a> •
  <a href="#-features">Features</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-team">Team</a>
</p>

<p align="center">
  <img src="GUI/Logos/social-preview.png" alt="College Communication System" width="80%">
</p>

---

## 📌 Overview

**CCS** replaces scattered social media groups and email with one channel for the whole college.

<table>
  <tr>
    <th width="33%">🎓 Student</th>
    <th width="33%">👩‍🏫 Professor</th>
    <th width="33%">🛠️ Administrator</th>
  </tr>
  <tr valign="top">
    <td>Follows announcements, checks grades, downloads files and messages professors</td>
    <td>Publishes announcements, sees enrolled students, enters grades and replies</td>
    <td>Manages accounts, courses, departments and the calendar, and reviews reports</td>
  </tr>
</table>

```mermaid
flowchart LR
    A[🛠️ Administrator] -->|college announcements| C((CCS))
    P[👩‍🏫 Professor] -->|course updates and grades| C
    C -->|notifications| S[🎓 Student]
    S <-->|messages| P
```

## ✨ Features

| | Feature | Details |
| :-: | --- | --- |
| 📢 | **Announcements** | Priority, expiry date, attachments and read status |
| 💬 | **Messaging** | Direct conversations with file sharing |
| 🔔 | **Notifications** | New announcements and messages |
| 📚 | **Academics** | Registration, timetable, assignments, attendance, exams and results |
| 🔍 | **Search** | Announcements, conversations and users |
| 🔐 | **Accounts** | Lock after 5 failed logins, logout after 30 idle minutes |
| 🌓 | **Interface** | Arabic and English, light and dark themes, mobile friendly |

## 🚀 Getting Started

No installation needed. Open `index.html` in a modern browser.

## ⚠️ Prototype Limitations

<details>
<summary>Click to view</summary>

- Data stays in the browser and is not shared between devices or users.
- E-mail confirmation and password reset are simulated.
- Attachments are limited to 1.5 MB per file.
- Permissions are enforced in the browser only. Do not use real student data.

</details>


## 👥 Team

Department of Network Technology

<table>
  <tr>
     <td align="center">👤<br><b>Mohamed Dabour</b></td>
     <td align="center">👤<br><b>Mohannad Ahmed</b></td>
     <td align="center">👤<br><b>Mohamed Ahmed</b></td>
     <td align="center">👤<br><b>Abdelrahman Ashraf</b></td>
     <td align="center">👤<br><b>Mohamed Khalil</b></td>
  </tr>
</table>

**Supervisor:** Dr. Walaa Abdelaal  
**Teaching Assistant:** Nada Hamdy

## 📄 License

Released under the [MIT License](GUI/LICENSE).

Released under the [MIT License](GUI/LICENSE).
