# Student Mentoring & Management System (SMMS)

Full-stack web application built with **React**, **Express.js**, **MySQL**, **JWT Authentication**, and **bcrypt** for managing students, faculty mentors, mentoring sessions, reminders, feedback, and reports.

## Project Structure

- **[`Backend/`](./Backend)** — Express 5 REST API with MySQL (`mysql2`), JWT auth middleware (`middlewares/auth.middleware.js`), MVC layers (`routes/`, `services/`, `models/`, `db/`).
  - `/students` — Student CRUD & authentication
  - `/staffs` — Staff/Mentor CRUD & authentication
  - `/studentMentors` — Mentor-student assignment mapping
  - `/studentMentorings` — Mentoring session scheduling & records
  - `/reminders` — Session reminder management
- **[`Frontend/`](./Frontend)** — React application (`react-router-dom`) featuring role-based layouts & pages for **Admin**, **Mentor**, and **Student** (`dashboards`, `sessions`, `feedback`, `manageUsers`, `reports`).

## Getting Started

### Backend

```bash
cd Backend
npm install
node index.js
```

Configure MySQL connection settings in `Backend/db/mysql.js`. The server runs on port `5000`.

### Frontend

```bash
cd Frontend
npm install
npm start
```

The React app runs on `http://localhost:3000`.
