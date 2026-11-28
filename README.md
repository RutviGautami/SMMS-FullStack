# Student Mentoring Management System (SMMS)

A full-stack **Express.js + React** academic mentoring platform built to manage mentor-mentee allocations, mentoring sessions, action-item tracking, feedback reviews, and departmental progress reports with Role-Based Access Control (Admin, Mentor, Student).

## Tech Stack
- **Frontend:** React, React Router, Bootstrap 5, Context API
- **Backend:** Node.js, Express.js, CORS, persistent JSON repository (`server/data/db.json`)

## Architecture & Features
- **Role-Based Portals:** Dedicated dashboards for Admin, Mentor, and Student with 1-click demo login + automatic offline demo fallback if the Express server is not running.
- **User & Allocation Management:** Full CRUD for Mentors & Students, CSV Bulk Import, Mentor-Mentee assignment, and Role permissions matrix.
- **Mentoring Sessions & Reminders:** Schedule/edit sessions linked to students & mentors, track completion status, upload guidelines, and manage reminders.
- **Feedback & Reporting:** Bidirectional mentor/student feedback with rating averages, department summaries, pending session tracking, and **CSV / Print-PDF export**.

## Quick Start

### 1. Start the Express.js API (`http://localhost:5000`)
```bash
cd server
npm install
npm start
```

### 2. Start the React Frontend (`http://localhost:3000`)
```bash
cd client
npm install
npm start
```

### Demo Credentials
| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` |
| **Mentor** | `mentor` | `mentor123` |
| **Student** | `student` | `student123` |

## REST API Endpoints
- `GET /api/health` — API health check
- `POST /api/auth/login` — Role-based login
- `GET/POST/PUT/DELETE /api/mentors` — Mentor management
- `GET/POST/PUT/DELETE /api/students` — Student management
- `POST /api/students/assign` & `POST /api/students/bulk` — Assignment & CSV bulk import
- `GET/POST/PUT/DELETE /api/sessions` — Mentoring session CRUD
- `GET/POST/PUT/DELETE /api/feedback` — Feedback & ratings CRUD
- `GET/POST/DELETE /api/reminders` — Reminder management
- `GET /api/reports/summary` — Live aggregated metrics

