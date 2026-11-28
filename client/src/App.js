import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import { AdminDashboard, MentorDashboard, StudentDashboard } from "./pages/Dashboard";
import { Mentors, Students, BulkImport, AssignMentor, Roles } from "./pages/Users";
import { SessionsList, SessionDetails, UploadDocs, History, Reminders } from "./pages/Sessions";
import { MentorFeedback, StudentFeedback, SummaryReport, Reviews } from "./pages/Feedback";
import { MentorMenteeReport, StudentProgress, DepartmentSummary, PendingSessions, Export } from "./pages/Reports";
import Login from "./pages/Login";
import { AppDataProvider, useAppData } from "./context/AppData";

function Navbar() {
  const { currentUser, logout, apiConnected } = useAppData();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3 shadow-sm">
      <Link className="navbar-brand fw-bold" to={currentUser ? "/dashboard/admin" : "/"}>
        SMMS
      </Link>
      <div className="navbar-nav me-auto flex-row flex-wrap gap-2">
        <Link className="nav-link" to="/dashboard/admin">Admin</Link>
        <Link className="nav-link" to="/dashboard/mentor">Mentor</Link>
        <Link className="nav-link" to="/dashboard/student">Student</Link>
        <Link className="nav-link" to="/users/mentors">Mentors</Link>
        <Link className="nav-link" to="/users/students">Students</Link>
        <Link className="nav-link" to="/sessions/list">Sessions</Link>
        <Link className="nav-link" to="/feedback/mentor">Feedback</Link>
        <Link className="nav-link" to="/reports/mentor-mentee">Reports</Link>
      </div>
      <div className="d-flex align-items-center gap-2">
        <span className={`badge ${apiConnected ? "bg-success" : "bg-warning text-dark"}`}>
          {apiConnected ? "Express API Live" : "Local Demo Mode"}
        </span>
        {currentUser ? (
          <>
            <span className="text-white small d-none d-md-inline">
              {currentUser.name} ({currentUser.role})
            </span>
            <button className="btn btn-sm btn-light" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link className="btn btn-sm btn-outline-light" to="/">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <AppDataProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Login />} />

          {/* Dashboards */}
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/dashboard/mentor/:id" element={<MentorDashboard />} />
          <Route path="/dashboard/mentor" element={<MentorDashboard />} />
          <Route path="/dashboard/student/:id" element={<StudentDashboard />} />
          <Route path="/dashboard/student" element={<StudentDashboard />} />

          {/* User Management */}
          <Route path="/users/mentors" element={<Mentors />} />
          <Route path="/users/students" element={<Students />} />
          <Route path="/users/import" element={<BulkImport />} />
          <Route path="/users/assign" element={<AssignMentor />} />
          <Route path="/users/roles" element={<Roles />} />

          {/* Sessions */}
          <Route path="/sessions/list" element={<SessionsList />} />
          <Route path="/sessions/details" element={<SessionDetails />} />
          <Route path="/sessions/upload" element={<UploadDocs />} />
          <Route path="/sessions/history" element={<History />} />
          <Route path="/sessions/reminders" element={<Reminders />} />

          {/* Feedback */}
          <Route path="/feedback/mentor" element={<MentorFeedback />} />
          <Route path="/feedback/student" element={<StudentFeedback />} />
          <Route path="/feedback/summary" element={<SummaryReport />} />
          <Route path="/feedback/reviews" element={<Reviews />} />

          {/* Reports */}
          <Route path="/reports/mentor-mentee" element={<MentorMenteeReport />} />
          <Route path="/reports/student-progress" element={<StudentProgress />} />
          <Route path="/reports/department" element={<DepartmentSummary />} />
          <Route path="/reports/pending" element={<PendingSessions />} />
          <Route path="/reports/export" element={<Export />} />
        </Routes>
      </BrowserRouter>
    </AppDataProvider>
  );
}
