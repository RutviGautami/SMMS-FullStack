import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./logincss.css";

export default function Login() {
  const [EmailAddress, setEmailAddress] = useState("");
  const [Password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    // -------------------- ADMIN --------------------
    if (role === "Admin") {
      if (EmailAddress === "admin@gmail.com" && Password === "admin123") {
        // store admin info if you want
        localStorage.setItem("role", "Admin");
        localStorage.setItem("EmailAddress", EmailAddress);
        navigate("/admin");
      } else {
        alert("Invalid admin credentials");
      }
      return;
    }

    // -------------------- MENTOR / STUDENT --------------------
    if (!EmailAddress || !Password) {
      alert("Please enter EmailAddress and Password!");
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/${role}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ EmailAddress, Password })  
      });

      const data = await res.json();

      if (data.data) {
        // store token & info
        localStorage.setItem("token", data.data);
        localStorage.setItem("EmailAddress", EmailAddress);
        localStorage.setItem("id", data.id);
        localStorage.setItem("role", role);

        if (role === "staffs") navigate(`/mentor/${data.id}`);
        else navigate(`/student/${data.id}`);
      } else {
        alert("Invalid credentials");
      }

    } catch (error) {
      console.error(error);
      alert("Login failed. Please try again.");
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center main vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "600px" }}>
        <h3 className="text-center mb-3">Login</h3>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">EmailAddress</label>
            <input
              type="text"
              className="form-control"
              value={EmailAddress}
              onChange={e => setEmailAddress(e.target.value)}
              placeholder="Enter EmailAddress"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={Password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter Password"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Role</label>
            <select
              className="form-select"
              value={role}
              onChange={e => setRole(e.target.value)}
            >
              <option value="Admin">Admin</option>
              <option value="staffs">Mentor</option>
              <option value="students">Student</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}