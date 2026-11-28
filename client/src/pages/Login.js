import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppData } from "../context/AppData";
import "../App.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, mentors, students } = useAppData();
  const navigate = useNavigate();

  async function submitCredentials(creds) {
    setError("");
    setLoading(true);
    try {
      const user = await login(creds);
      if (user.role === "Admin") navigate("/dashboard/admin");
      else if (user.role === "Mentor") navigate(`/dashboard/mentor/${user.mentorId || mentors[0]?.id || 101}`);
      else navigate(`/dashboard/student/${user.studentId || students[0]?.id || 1}`);
    } catch (err) {
      setError(err.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Please enter username/email and password.");
      return;
    }
    submitCredentials({ username, password, role });
  }

  function handleQuickDemo(selectedRole) {
    const map = {
      Admin: { username: "admin", password: "admin123", role: "Admin" },
      Mentor: { username: "mentor", password: "mentor123", role: "Mentor" },
      Student: { username: "student", password: "student123", role: "Student" }
    };
    const creds = map[selectedRole];
    setRole(creds.role);
    setUsername(creds.username);
    setPassword(creds.password);
    submitCredentials(creds);
  }

  return (
    <div className="d-flex justify-content-center align-items-center py-5 px-3" style={{ minHeight: "calc(100vh - 56px)" }}>
      <div className="card shadow p-4" style={{ width: "420px" }}>
        <h3 className="text-center fw-bold mb-1 text-primary">Student Mentoring System</h3>
        <p className="text-center text-muted small mb-4">Full-Stack Express.js + React Portal</p>

        {error && <div className="alert alert-danger py-2 small">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Role</label>
            <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="Admin">Admin</option>
              <option value="Mentor">Mentor</option>
              <option value="Student">Student</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Username or Email</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. admin / mentor / student"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <hr className="my-4" />
        <div className="text-center">
          <div className="small text-muted fw-semibold mb-2">1-Click Demo Login (Interview Mode)</div>
          <div className="d-flex gap-2 justify-content-center">
            <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => handleQuickDemo("Admin")}>
              Admin
            </button>
            <button type="button" className="btn btn-sm btn-outline-success" onClick={() => handleQuickDemo("Mentor")}>
              Mentor
            </button>
            <button type="button" className="btn btn-sm btn-outline-dark" onClick={() => handleQuickDemo("Student")}>
              Student
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
