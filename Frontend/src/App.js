// src/App.js
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import './App.css';

import AdminLayout from "./components/adminlayout";
import StudentLayout from "./components/studentlayout";
import MentorLayout from "./components/mentorlayout";

// Dashboards
import { AdminDashboard } from "./pages/dashboard/admin";
import { MentorDashboard } from "./pages/dashboard/mentor";
import { StudentDashboard } from "./pages/dashboard/student";

// User Management
import { Students } from "./pages/manageUsers/student.manage";
import { Mentors } from "./pages/manageUsers/mentor.manage";
import { AssignMentor, Roles } from "./pages/manageUsers/other.manage";

// Sessions
import { SessionsList } from "./pages/sessions/allsessions";
import { SessionDetails } from "./pages/sessions/sessiondetails";
import { Reminders } from "./pages/sessions/remainder";

// Feedback & Reports
import { FeedbackList } from "./pages/feedback/feedback";
import { InputFeedback } from "./pages/feedback/inputfeedback";
import { Reports } from "./pages/reports/reports";

import Login from "./pages/login/loginpage";

// ------------------- ProtectedRoute -------------------
function ProtectedRoute({ children, roleRequired }) {
  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("id"); // logged in user ID

  // Get the current path segments
  const pathSegments = window.location.pathname.split("/").filter(Boolean);
  const paramId = pathSegments[1]; // second segment is :id for student/mentor

  // Admin: only role matters
  if (roleRequired === "Admin" && role !== "Admin") return <Navigate to="/" replace />;

  // Students and Mentors: role AND ID must match
  if (roleRequired === "students" && (role !== "students" || paramId !== userId)) return <Navigate to="/" replace />;
  if (roleRequired === "staffs" && (role !== "staffs" || paramId !== userId)) return <Navigate to="/" replace />;

  return children;
}

// ------------------- App Component -------------------
export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public login route */}
        <Route path="/" element={<Login />} />

        {/* Admin routes */}
        <Route path="/admin" element={
          <ProtectedRoute roleRequired="Admin">
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard/mentor/:id" element={<MentorDashboard />} />
          <Route path="dashboard/student/:id" element={<StudentDashboard />} />

          <Route path="users/mentors" element={<Mentors />} />
          <Route path="users/students" element={<Students />} />
          <Route path="users/assign" element={<AssignMentor />} />
          <Route path="users/roles" element={<Roles />} />

          <Route path="sessions" element={<SessionsList role="admin" />} />
          <Route path="session/:sessionId" element={<SessionDetails role="admin" />} />
          <Route path="sessions/reminders" element={<Reminders role="admin" />} />

          <Route path="feedback" element={<FeedbackList role="admin" />} />
          <Route path="reports" element={<Reports role="admin" />} />
        </Route>

        {/* Student routes */}
        <Route path="/student/:id" element={
          <ProtectedRoute roleRequired="students">
            <StudentLayout />
          </ProtectedRoute>
        }>
          <Route index element={<StudentDashboard />} />
          <Route path="session/:sessionId" element={<SessionDetails role="students" />} />
          <Route path="feedback" element={<InputFeedback role="students" />} />
        </Route>

        {/* Mentor routes */}
        <Route path="/mentor/:id" element={
          <ProtectedRoute roleRequired="staffs">
            <MentorLayout />
          </ProtectedRoute>
        }>
          <Route index element={<MentorDashboard />} />
          <Route path="sessions" element={<SessionsList role="mentor" />} />
          <Route path="session/:sessionId" element={<SessionDetails role="mentor" />} />
          <Route path="feedback" element={<InputFeedback role="mentor" />} />
          <Route path="reports" element={<Reports role="mentor" />} />
        </Route>

        {/* Catch-all route */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}