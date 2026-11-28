const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_DIR = path.join(__dirname, "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

app.use(cors());
app.use(express.json());

const DEFAULT_DB = {
  mentors: [
    { id: 101, name: "Ms. Payalben S Kanjiya", email: "payal.kanjiya@darshan.ac.in", phone: "9712729166", dept: "Computer Science", office: "Block B-204" },
    { id: 102, name: "Mr. Rajesh Mehta", email: "rajesh.mehta@darshan.ac.in", phone: "9876543210", dept: "Information Technology", office: "Block A-108" },
    { id: 103, name: "Dr. Anjali Shah", email: "anjali.shah@darshan.ac.in", phone: "9123456789", dept: "Electronics", office: "Block C-302" },
    { id: 104, name: "Prof. Manish Patel", email: "manish.patel@darshan.ac.in", phone: "9234567890", dept: "Mechanical", office: "Block D-110" }
  ],
  students: [
    { id: 1, name: "Rutvi Gautami", enrollment: "24010101077", email: "rutvigautami1@gmail.com", phone: "8320325774", mentorId: 101, dept: "Computer Science", status: "On Track" },
    { id: 2, name: "Aarav Patel", enrollment: "24010101012", email: "aarav.patel@darshan.ac.in", phone: "8888888888", mentorId: 102, dept: "Information Technology", status: "On Track" },
    { id: 3, name: "Neha Sharma", enrollment: "24010101029", email: "neha.sharma@darshan.ac.in", phone: "7777777777", mentorId: 101, dept: "Computer Science", status: "Needs Follow-up" },
    { id: 4, name: "Karan Mehta", enrollment: "24010101045", email: "karan.mehta@darshan.ac.in", phone: "6666666666", mentorId: 104, dept: "Mechanical", status: "On Track" },
    { id: 5, name: "Priya Desai", enrollment: "24010101051", email: "priya.desai@darshan.ac.in", phone: "5555555555", mentorId: 101, dept: "Computer Science", status: "On Track" },
    { id: 6, name: "Sneha Kapoor", enrollment: "24010101063", email: "sneha.kapoor@darshan.ac.in", phone: "3333333333", mentorId: 103, dept: "Electronics", status: "At Risk" }
  ],
  sessions: [
    { id: 1, studentId: 1, mentorId: 101, date: "2026-09-10", topics: "DSA preparation & LeetCode roadmap", action: "Solve 30 medium graph/DP problems", status: "completed" },
    { id: 2, studentId: 2, mentorId: 102, date: "2026-09-12", topics: "Exam preparation & time management", action: "Mock test schedule", status: "completed" },
    { id: 3, studentId: 3, mentorId: 101, date: "2026-09-18", topics: "Full-stack project architecture review", action: "Set up Express API & GitHub CI", status: "pending" },
    { id: 4, studentId: 4, mentorId: 104, date: "2026-09-22", topics: "Attendance & lab submissions", action: "Weekly check-in", status: "pending" },
    { id: 5, studentId: 5, mentorId: 101, date: "2026-09-25", topics: "Internship resume & mock interview", action: "Update resume bullets", status: "completed" }
  ],
  feedbacks: [
    { id: 1, studentId: 1, mentorId: 101, student: "Rutvi Gautami", mentor: "Ms. Payalben S Kanjiya", authorRole: "Mentor", content: "Strong coding consistency and timely project milestones.", rating: 5, date: "2026-09-11" },
    { id: 2, studentId: 3, mentorId: 101, student: "Neha Sharma", mentor: "Ms. Payalben S Kanjiya", authorRole: "Mentor", content: "Good progress on frontend modules; needs more practice on REST error handling.", rating: 4, date: "2026-09-19" },
    { id: 3, studentId: 1, mentorId: 101, student: "Rutvi Gautami", mentor: "Ms. Payalben S Kanjiya", authorRole: "Student", content: "Mentoring sessions helped structure interview preparation and project design.", rating: 5, date: "2026-09-12" }
  ],
  reminders: [
    { id: 1, date: "2026-10-02", note: "Mid-semester progress review with CSE mentees", priority: "High" },
    { id: 2, date: "2026-10-08", note: "Collect pending mentoring action reports", priority: "Medium" }
  ]
};

function readDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DB, null, 2));
    return JSON.parse(JSON.stringify(DEFAULT_DB));
  }
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch {
    fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DB, null, 2));
    return JSON.parse(JSON.stringify(DEFAULT_DB));
  }
}

function writeDb(data) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "SMMS Express API", timestamp: new Date().toISOString() });
});

// Auth Login
app.post("/api/auth/login", (req, res) => {
  const { username, password, role } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ message: "Username/Email and password are required." });
  }

  const db = readDb();
  const normalized = String(username).trim().toLowerCase();

  if (role === "Admin") {
    if ((normalized === "admin" || normalized === "admin@darshan.ac.in") && password === "admin123") {
      return res.json({
        user: { id: 0, name: "System Administrator", email: "admin@darshan.ac.in", role: "Admin" }
      });
    }
    return res.status(401).json({ message: "Invalid Admin credentials (try admin / admin123)." });
  }

  if (role === "Mentor") {
    const matchedMentor = db.mentors.find(
      (m) => m.email.toLowerCase() === normalized || m.name.toLowerCase().includes(normalized)
    );
    if ((normalized === "mentor" || matchedMentor) && password === "mentor123") {
      const mentor = matchedMentor || db.mentors[0];
      return res.json({
        user: { id: mentor.id, name: mentor.name, email: mentor.email, role: "Mentor", mentorId: mentor.id }
      });
    }
    return res.status(401).json({ message: "Invalid Mentor credentials (try mentor / mentor123)." });
  }

  if (role === "Student") {
    const matchedStudent = db.students.find(
      (s) => s.email.toLowerCase() === normalized || s.enrollment === username.trim() || s.name.toLowerCase().includes(normalized)
    );
    if ((normalized === "student" || matchedStudent) && password === "student123") {
      const student = matchedStudent || db.students[0];
      return res.json({
        user: { id: student.id, name: student.name, email: student.email, role: "Student", studentId: student.id }
      });
    }
    return res.status(401).json({ message: "Invalid Student credentials (try student / student123)." });
  }

  return res.status(400).json({ message: "Unsupported role selected." });
});

// Mentors CRUD
app.get("/api/mentors", (req, res) => {
  const db = readDb();
  res.json(db.mentors);
});

app.post("/api/mentors", (req, res) => {
  const db = readDb();
  const { name, email, phone, dept, office } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ message: "Mentor name and email are required." });
  }
  const newMentor = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim(),
    phone: (phone || "").trim(),
    dept: (dept || "Computer Science").trim(),
    office: (office || "Faculty Block").trim()
  };
  db.mentors.push(newMentor);
  writeDb(db);
  res.status(201).json(newMentor);
});

app.put("/api/mentors/:id", (req, res) => {
  const db = readDb();
  const id = Number(req.params.id);
  const idx = db.mentors.findIndex((m) => m.id === id);
  if (idx === -1) return res.status(404).json({ message: "Mentor not found." });
  db.mentors[idx] = { ...db.mentors[idx], ...req.body, id };
  writeDb(db);
  res.json(db.mentors[idx]);
});

app.delete("/api/mentors/:id", (req, res) => {
  const db = readDb();
  const id = Number(req.params.id);
  db.mentors = db.mentors.filter((m) => m.id !== id);
  writeDb(db);
  res.json({ deleted: true, id });
});

// Students CRUD
app.get("/api/students", (req, res) => {
  const db = readDb();
  res.json(db.students);
});

app.post("/api/students", (req, res) => {
  const db = readDb();
  const { name, enrollment, email, phone, dept, mentorId, status } = req.body || {};
  if (!name || !enrollment) {
    return res.status(400).json({ message: "Student name and enrollment are required." });
  }
  const newStudent = {
    id: Date.now(),
    name: name.trim(),
    enrollment: enrollment.trim(),
    email: (email || "").trim(),
    phone: (phone || "").trim(),
    dept: (dept || "Computer Science").trim(),
    mentorId: mentorId ? Number(mentorId) : null,
    status: status || "On Track"
  };
  db.students.push(newStudent);
  writeDb(db);
  res.status(201).json(newStudent);
});

app.put("/api/students/:id", (req, res) => {
  const db = readDb();
  const id = Number(req.params.id);
  const idx = db.students.findIndex((s) => s.id === id);
  if (idx === -1) return res.status(404).json({ message: "Student not found." });
  db.students[idx] = { ...db.students[idx], ...req.body, id };
  writeDb(db);
  res.json(db.students[idx]);
});

app.delete("/api/students/:id", (req, res) => {
  const db = readDb();
  const id = Number(req.params.id);
  db.students = db.students.filter((s) => s.id !== id);
  writeDb(db);
  res.json({ deleted: true, id });
});

app.post("/api/students/assign", (req, res) => {
  const db = readDb();
  const studentId = Number(req.body?.studentId);
  const mentorId = Number(req.body?.mentorId);
  const idx = db.students.findIndex((s) => s.id === studentId);
  if (idx === -1) return res.status(404).json({ message: "Student not found." });
  db.students[idx].mentorId = mentorId;
  writeDb(db);
  res.json(db.students[idx]);
});

app.post("/api/students/bulk", (req, res) => {
  const db = readDb();
  const records = Array.isArray(req.body?.records) ? req.body.records : [];
  if (records.length === 0) {
    return res.status(400).json({ message: "No records provided." });
  }
  const created = records
    .filter((r) => r.name && r.enrollment)
    .map((r, i) => ({
      id: Date.now() + i,
      name: String(r.name).trim(),
      enrollment: String(r.enrollment).trim(),
      email: String(r.email || "").trim(),
      phone: String(r.phone || "").trim(),
      dept: String(r.dept || "Computer Science").trim(),
      mentorId: r.mentorId ? Number(r.mentorId) : null,
      status: r.status || "On Track"
    }));
  db.students.push(...created);
  writeDb(db);
  res.status(201).json({ importedCount: created.length, students: created });
});

// Sessions CRUD
app.get("/api/sessions", (req, res) => {
  const db = readDb();
  res.json(db.sessions);
});

app.post("/api/sessions", (req, res) => {
  const db = readDb();
  const { studentId, mentorId, date, topics, action, status } = req.body || {};
  if (!studentId || !date || !topics) {
    return res.status(400).json({ message: "Student, date, and topics are required." });
  }
  const student = db.students.find((s) => s.id === Number(studentId));
  const newSession = {
    id: Date.now(),
    studentId: Number(studentId),
    mentorId: mentorId ? Number(mentorId) : (student?.mentorId || 101),
    date,
    topics: topics.trim(),
    action: (action || "Follow-up in next session").trim(),
    status: status || "pending"
  };
  db.sessions.push(newSession);
  writeDb(db);
  res.status(201).json(newSession);
});

app.put("/api/sessions/:id", (req, res) => {
  const db = readDb();
  const id = Number(req.params.id);
  const idx = db.sessions.findIndex((s) => s.id === id);
  if (idx === -1) return res.status(404).json({ message: "Session not found." });
  db.sessions[idx] = { ...db.sessions[idx], ...req.body, id };
  writeDb(db);
  res.json(db.sessions[idx]);
});

app.delete("/api/sessions/:id", (req, res) => {
  const db = readDb();
  const id = Number(req.params.id);
  db.sessions = db.sessions.filter((s) => s.id !== id);
  writeDb(db);
  res.json({ deleted: true, id });
});

// Feedback CRUD
app.get("/api/feedback", (req, res) => {
  const db = readDb();
  res.json(db.feedbacks);
});

app.post("/api/feedback", (req, res) => {
  const db = readDb();
  const { student, mentor, studentId, mentorId, authorRole, content, rating } = req.body || {};
  if (!content) {
    return res.status(400).json({ message: "Feedback content is required." });
  }
  const matchedStu = db.students.find((s) => s.id === Number(studentId));
  const matchedMen = db.mentors.find((m) => m.id === Number(mentorId));
  const item = {
    id: Date.now(),
    studentId: matchedStu ? matchedStu.id : (studentId ? Number(studentId) : null),
    mentorId: matchedMen ? matchedMen.id : (mentorId ? Number(mentorId) : null),
    student: student || matchedStu?.name || "General",
    mentor: mentor || matchedMen?.name || "Faculty Mentor",
    authorRole: authorRole || "Mentor",
    content: content.trim(),
    rating: Math.min(5, Math.max(1, Number(rating) || 5)),
    date: new Date().toISOString().slice(0, 10)
  };
  db.feedbacks.push(item);
  writeDb(db);
  res.status(201).json(item);
});

app.put("/api/feedback/:id", (req, res) => {
  const db = readDb();
  const id = Number(req.params.id);
  const idx = db.feedbacks.findIndex((f) => f.id === id);
  if (idx === -1) return res.status(404).json({ message: "Feedback not found." });
  db.feedbacks[idx] = { ...db.feedbacks[idx], ...req.body, id };
  writeDb(db);
  res.json(db.feedbacks[idx]);
});

app.delete("/api/feedback/:id", (req, res) => {
  const db = readDb();
  const id = Number(req.params.id);
  db.feedbacks = db.feedbacks.filter((f) => f.id !== id);
  writeDb(db);
  res.json({ deleted: true, id });
});

// Reminders CRUD
app.get("/api/reminders", (req, res) => {
  const db = readDb();
  res.json(db.reminders);
});

app.post("/api/reminders", (req, res) => {
  const db = readDb();
  const { date, note, priority } = req.body || {};
  if (!date || !note) {
    return res.status(400).json({ message: "Date and note are required." });
  }
  const reminder = {
    id: Date.now(),
    date,
    note: note.trim(),
    priority: priority || "Medium"
  };
  db.reminders.push(reminder);
  writeDb(db);
  res.status(201).json(reminder);
});

app.delete("/api/reminders/:id", (req, res) => {
  const db = readDb();
  const id = Number(req.params.id);
  db.reminders = db.reminders.filter((r) => r.id !== id);
  writeDb(db);
  res.json({ deleted: true, id });
});

// Reports summary
app.get("/api/reports/summary", (req, res) => {
  const db = readDb();
  const pendingSessions = db.sessions.filter((s) => s.status === "pending").length;
  const completedSessions = db.sessions.filter((s) => s.status === "completed").length;
  const avgRating =
    db.feedbacks.length > 0
      ? Number((db.feedbacks.reduce((sum, f) => sum + Number(f.rating || 0), 0) / db.feedbacks.length).toFixed(2))
      : 0;

  res.json({
    totalMentors: db.mentors.length,
    totalStudents: db.students.length,
    totalSessions: db.sessions.length,
    pendingSessions,
    completedSessions,
    avgFeedbackRating: avgRating
  });
});

app.listen(PORT, () => {
  console.log(`SMMS Express API running on http://localhost:${PORT}`);
});

