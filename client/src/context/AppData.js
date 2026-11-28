import { createContext, useContext, useEffect, useState } from "react";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const INITIAL_MENTORS = [
  { id: 101, name: "Ms. Payalben S Kanjiya", email: "payal.kanjiya@darshan.ac.in", phone: "9712729166", dept: "Computer Science", office: "Block B-204" },
  { id: 102, name: "Mr. Rajesh Mehta", email: "rajesh.mehta@darshan.ac.in", phone: "9876543210", dept: "Information Technology", office: "Block A-108" },
  { id: 103, name: "Dr. Anjali Shah", email: "anjali.shah@darshan.ac.in", phone: "9123456789", dept: "Electronics", office: "Block C-302" },
  { id: 104, name: "Prof. Manish Patel", email: "manish.patel@darshan.ac.in", phone: "9234567890", dept: "Mechanical", office: "Block D-110" }
];

const INITIAL_STUDENTS = [
  { id: 1, name: "Rutvi Gautami", enrollment: "24010101077", email: "rutvigautami1@gmail.com", phone: "8320325774", mentorId: 101, dept: "Computer Science", status: "On Track" },
  { id: 2, name: "Aarav Patel", enrollment: "24010101012", email: "aarav.patel@darshan.ac.in", phone: "8888888888", mentorId: 102, dept: "Information Technology", status: "On Track" },
  { id: 3, name: "Neha Sharma", enrollment: "24010101029", email: "neha.sharma@darshan.ac.in", phone: "7777777777", mentorId: 101, dept: "Computer Science", status: "Needs Follow-up" },
  { id: 4, name: "Karan Mehta", enrollment: "24010101045", email: "karan.mehta@darshan.ac.in", phone: "6666666666", mentorId: 104, dept: "Mechanical", status: "On Track" },
  { id: 5, name: "Priya Desai", enrollment: "24010101051", email: "priya.desai@darshan.ac.in", phone: "5555555555", mentorId: 101, dept: "Computer Science", status: "On Track" },
  { id: 6, name: "Sneha Kapoor", enrollment: "24010101063", email: "sneha.kapoor@darshan.ac.in", phone: "3333333333", mentorId: 103, dept: "Electronics", status: "At Risk" }
];

const INITIAL_SESSIONS = [
  { id: 1, studentId: 1, mentorId: 101, date: "2026-09-10", topics: "DSA preparation & LeetCode roadmap", action: "Solve 30 medium graph/DP problems", status: "completed" },
  { id: 2, studentId: 2, mentorId: 102, date: "2026-09-12", topics: "Exam preparation & time management", action: "Mock test schedule", status: "completed" },
  { id: 3, studentId: 3, mentorId: 101, date: "2026-09-18", topics: "Full-stack project architecture review", action: "Set up Express API & GitHub CI", status: "pending" },
  { id: 4, studentId: 4, mentorId: 104, date: "2026-09-22", topics: "Attendance & lab submissions", action: "Weekly check-in", status: "pending" },
  { id: 5, studentId: 5, mentorId: 101, date: "2026-09-25", topics: "Internship resume & mock interview", action: "Update resume bullets", status: "completed" }
];

const INITIAL_FEEDBACKS = [
  { id: 1, studentId: 1, mentorId: 101, student: "Rutvi Gautami", mentor: "Ms. Payalben S Kanjiya", authorRole: "Mentor", content: "Strong coding consistency and timely project milestones.", rating: 5, date: "2026-09-11" },
  { id: 2, studentId: 3, mentorId: 101, student: "Neha Sharma", mentor: "Ms. Payalben S Kanjiya", authorRole: "Mentor", content: "Good progress on frontend modules; needs more practice on REST error handling.", rating: 4, date: "2026-09-19" },
  { id: 3, studentId: 1, mentorId: 101, student: "Rutvi Gautami", mentor: "Ms. Payalben S Kanjiya", authorRole: "Student", content: "Mentoring sessions helped structure interview preparation and project design.", rating: 5, date: "2026-09-12" }
];

const INITIAL_REMINDERS = [
  { id: 1, date: "2026-10-02", note: "Mid-semester progress review with CSE mentees", priority: "High" },
  { id: 2, date: "2026-10-08", note: "Collect pending mentoring action reports", priority: "Medium" }
];

const AppDataContext = createContext();

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppDataProvider({ children }) {
  const [mentors, setMentors] = useState(() => readStorage("smms_mentors", INITIAL_MENTORS));
  const [students, setStudents] = useState(() => readStorage("smms_students", INITIAL_STUDENTS));
  const [sessions, setSessions] = useState(() => readStorage("smms_sessions", INITIAL_SESSIONS));
  const [feedbacks, setFeedbacks] = useState(() => readStorage("smms_feedbacks", INITIAL_FEEDBACKS));
  const [reminders, setReminders] = useState(() => readStorage("smms_reminders", INITIAL_REMINDERS));
  const [currentUser, setCurrentUser] = useState(() => readStorage("smms_user", null));
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => { localStorage.setItem("smms_mentors", JSON.stringify(mentors)); }, [mentors]);
  useEffect(() => { localStorage.setItem("smms_students", JSON.stringify(students)); }, [students]);
  useEffect(() => { localStorage.setItem("smms_sessions", JSON.stringify(sessions)); }, [sessions]);
  useEffect(() => { localStorage.setItem("smms_feedbacks", JSON.stringify(feedbacks)); }, [feedbacks]);
  useEffect(() => { localStorage.setItem("smms_reminders", JSON.stringify(reminders)); }, [reminders]);
  useEffect(() => {
    if (currentUser) localStorage.setItem("smms_user", JSON.stringify(currentUser));
    else localStorage.removeItem("smms_user");
  }, [currentUser]);

  useEffect(() => {
    let active = true;
    async function syncFromApi() {
      try {
        const health = await fetch(`${API_BASE}/health`);
        if (!health.ok) return;
        const [mRes, sRes, sesRes, fRes, rRes] = await Promise.all([
          fetch(`${API_BASE}/mentors`),
          fetch(`${API_BASE}/students`),
          fetch(`${API_BASE}/sessions`),
          fetch(`${API_BASE}/feedback`),
          fetch(`${API_BASE}/reminders`)
        ]);
        if (!active) return;
        if (mRes.ok) setMentors(await mRes.json());
        if (sRes.ok) setStudents(await sRes.json());
        if (sesRes.ok) setSessions(await sesRes.json());
        if (fRes.ok) setFeedbacks(await fRes.json());
        if (rRes.ok) setReminders(await rRes.json());
        setApiConnected(true);
      } catch {
        if (active) setApiConnected(false);
      }
    }
    syncFromApi();
    return () => { active = false; };
  }, []);

  async function apiRequest(path, options, localAction) {
    if (apiConnected) {
      try {
        const res = await fetch(`${API_BASE}${path}`, {
          headers: { "Content-Type": "application/json" },
          ...options
        });
        if (res.ok) {
          const data = await res.json();
          localAction(data);
          return data;
        }
      } catch {
        setApiConnected(false);
      }
    }
    return localAction(null);
  }

  async function login({ username, password, role }) {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Invalid credentials");
      setApiConnected(true);
      setCurrentUser(data.user);
      return data.user;
    } catch (err) {
      if (err.message && !err.message.includes("Failed to fetch")) {
        throw err;
      }
      // Offline demo fallback when Express server is not running
      const norm = String(username).trim().toLowerCase();
      if (role === "Admin" && (norm === "admin" || norm === "admin@darshan.ac.in") && password === "admin123") {
        const u = { id: 0, name: "System Administrator", email: "admin@darshan.ac.in", role: "Admin" };
        setCurrentUser(u);
        return u;
      }
      if (role === "Mentor" && password === "mentor123") {
        const m = mentors.find((x) => x.email.toLowerCase() === norm) || mentors[0];
        const u = { id: m.id, name: m.name, email: m.email, role: "Mentor", mentorId: m.id };
        setCurrentUser(u);
        return u;
      }
      if (role === "Student" && password === "student123") {
        const s = students.find((x) => x.email.toLowerCase() === norm || x.enrollment === username.trim()) || students[0];
        const u = { id: s.id, name: s.name, email: s.email, role: "Student", studentId: s.id };
        setCurrentUser(u);
        return u;
      }
      throw new Error("Invalid credentials. Use the quick demo buttons or start the Express server.");
    }
  }

  function logout() {
    setCurrentUser(null);
  }

  const saveMentor = (mentor, editingId) =>
    editingId
      ? apiRequest(`/mentors/${editingId}`, { method: "PUT", body: JSON.stringify(mentor) }, (data) => {
          const updated = data || { ...mentor, id: editingId };
          setMentors((prev) => prev.map((m) => (m.id === editingId ? updated : m)));
        })
      : apiRequest("/mentors", { method: "POST", body: JSON.stringify(mentor) }, (data) => {
          const created = data || { ...mentor, id: Date.now() };
          setMentors((prev) => [...prev, created]);
        });

  const deleteMentor = (id) =>
    apiRequest(`/mentors/${id}`, { method: "DELETE" }, () => {
      setMentors((prev) => prev.filter((m) => m.id !== id));
    });

  const saveStudent = (student, editingId) =>
    editingId
      ? apiRequest(`/students/${editingId}`, { method: "PUT", body: JSON.stringify(student) }, (data) => {
          const updated = data || { ...student, id: editingId };
          setStudents((prev) => prev.map((s) => (s.id === editingId ? updated : s)));
        })
      : apiRequest("/students", { method: "POST", body: JSON.stringify(student) }, (data) => {
          const created = data || { ...student, id: Date.now() };
          setStudents((prev) => [...prev, created]);
        });

  const deleteStudent = (id) =>
    apiRequest(`/students/${id}`, { method: "DELETE" }, () => {
      setStudents((prev) => prev.filter((s) => s.id !== id));
    });

  const assignMentor = (studentId, mentorId) =>
    apiRequest("/students/assign", { method: "POST", body: JSON.stringify({ studentId, mentorId }) }, () => {
      setStudents((prev) => prev.map((s) => (s.id === Number(studentId) ? { ...s, mentorId: Number(mentorId) } : s)));
    });

  const bulkImportStudents = (records) =>
    apiRequest("/students/bulk", { method: "POST", body: JSON.stringify({ records }) }, (data) => {
      const created =
        data?.students ||
        records.map((r, i) => ({
          id: Date.now() + i,
          name: r.name,
          enrollment: r.enrollment,
          email: r.email || "",
          phone: r.phone || "",
          dept: r.dept || "Computer Science",
          mentorId: r.mentorId ? Number(r.mentorId) : null,
          status: r.status || "On Track"
        }));
      setStudents((prev) => [...prev, ...created]);
      return created;
    });

  const saveSession = (session, editingId) =>
    editingId
      ? apiRequest(`/sessions/${editingId}`, { method: "PUT", body: JSON.stringify(session) }, (data) => {
          const updated = data || { ...session, id: editingId };
          setSessions((prev) => prev.map((s) => (s.id === editingId ? updated : s)));
        })
      : apiRequest("/sessions", { method: "POST", body: JSON.stringify(session) }, (data) => {
          const created = data || { ...session, id: Date.now() };
          setSessions((prev) => [...prev, created]);
        });

  const deleteSession = (id) =>
    apiRequest(`/sessions/${id}`, { method: "DELETE" }, () => {
      setSessions((prev) => prev.filter((s) => s.id !== id));
    });

  const saveFeedback = (feedback, editingId) =>
    editingId
      ? apiRequest(`/feedback/${editingId}`, { method: "PUT", body: JSON.stringify(feedback) }, (data) => {
          const updated = data || { ...feedback, id: editingId };
          setFeedbacks((prev) => prev.map((f) => (f.id === editingId ? updated : f)));
        })
      : apiRequest("/feedback", { method: "POST", body: JSON.stringify(feedback) }, (data) => {
          const created = data || { ...feedback, id: Date.now(), date: new Date().toISOString().slice(0, 10) };
          setFeedbacks((prev) => [...prev, created]);
        });

  const deleteFeedback = (id) =>
    apiRequest(`/feedback/${id}`, { method: "DELETE" }, () => {
      setFeedbacks((prev) => prev.filter((f) => f.id !== id));
    });

  const addReminder = (reminder) =>
    apiRequest("/reminders", { method: "POST", body: JSON.stringify(reminder) }, (data) => {
      const created = data || { ...reminder, id: Date.now() };
      setReminders((prev) => [...prev, created]);
    });

  const deleteReminder = (id) =>
    apiRequest(`/reminders/${id}`, { method: "DELETE" }, () => {
      setReminders((prev) => prev.filter((r) => r.id !== id));
    });

  return (
    <AppDataContext.Provider
      value={{
        mentors,
        setMentors,
        students,
        setStudents,
        sessions,
        setSessions,
        feedbacks,
        setFeedbacks,
        reminders,
        setReminders,
        currentUser,
        apiConnected,
        login,
        logout,
        saveMentor,
        deleteMentor,
        saveStudent,
        deleteStudent,
        assignMentor,
        bulkImportStudents,
        saveSession,
        deleteSession,
        saveFeedback,
        deleteFeedback,
        addReminder,
        deleteReminder
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  return useContext(AppDataContext);
}
