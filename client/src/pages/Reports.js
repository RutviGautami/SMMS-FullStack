import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppData } from "../context/AppData";
import "../App.css";

export function MentorMenteeReport() {
  const { students, mentors, sessions } = useAppData();
  const navigate = useNavigate();

  return (
    <div className="container py-4">
      <div className="card mb-3">
        <h3 className="fw-bold mb-3">Mentor-Mentee Allocation Report</h3>
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead><tr><th>Mentor</th><th>Student</th><th>Department</th><th>Sessions Conducted</th><th>Status</th></tr></thead>
            <tbody>
              {students.map((s) => {
                const mentor = mentors.find((m) => m.id === s.mentorId);
                const count = sessions.filter((se) => se.studentId === s.id).length;
                return (
                  <tr key={s.id}>
                    <td>{mentor ? mentor.name : "Unassigned"}</td>
                    <td className="fw-semibold">{s.name}</td>
                    <td>{s.dept}</td>
                    <td>{count}</td>
                    <td><span className={`badge ${s.status === "On Track" ? "bg-success" : "bg-warning text-dark"}`}>{s.status || "On Track"}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div className="d-flex gap-2 flex-wrap">
        <button className="btn btn-outline-primary" onClick={() => navigate("/reports/student-progress")}>Student Progress</button>
        <button className="btn btn-outline-primary" onClick={() => navigate("/reports/department")}>Department Summary</button>
        <button className="btn btn-outline-primary" onClick={() => navigate("/reports/pending")}>Pending Sessions</button>
        <button className="btn btn-primary" onClick={() => navigate("/reports/export")}>Export CSV / PDF</button>
      </div>
    </div>
  );
}

export function StudentProgress() {
  const { students, sessions } = useAppData();
  const navigate = useNavigate();

  return (
    <div className="container py-4">
      <div className="card">
        <h3 className="fw-bold mb-3">Student Progress Report</h3>
        <table className="table table-bordered table-striped">
          <thead><tr><th>Student</th><th>Enrollment</th><th>Completed Sessions</th><th>Pending Sessions</th><th>Overall Status</th></tr></thead>
          <tbody>
            {students.map((s) => {
              const stuSessions = sessions.filter((se) => se.studentId === s.id);
              const completed = stuSessions.filter((se) => se.status === "completed").length;
              const pending = stuSessions.filter((se) => se.status === "pending").length;
              return (
                <tr key={s.id}>
                  <td className="fw-semibold">{s.name}</td>
                  <td>{s.enrollment}</td>
                  <td>{completed}</td>
                  <td>{pending}</td>
                  <td><span className={`badge ${s.status === "On Track" ? "bg-success" : "bg-warning text-dark"}`}>{s.status || "On Track"}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div>
          <button className="btn btn-secondary mt-3" onClick={() => navigate("/reports/mentor-mentee")}>Back</button>
        </div>
      </div>
    </div>
  );
}

export function DepartmentSummary() {
  const { mentors, students } = useAppData();
  const navigate = useNavigate();
  const departments = [...new Set([...students.map((s) => s.dept), ...mentors.map((m) => m.dept)].filter(Boolean))];

  return (
    <div className="container py-4">
      <div className="card">
        <h3 className="fw-bold mb-3">Department Summary</h3>
        <table className="table table-bordered table-striped">
          <thead><tr><th>Department</th><th>Total Students</th><th>Total Mentors</th></tr></thead>
          <tbody>
            {departments.map((d) => (
              <tr key={d}>
                <td className="fw-semibold">{d}</td>
                <td>{students.filter((s) => s.dept === d).length}</td>
                <td>{mentors.filter((m) => m.dept === d).length}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div>
          <button className="btn btn-secondary mt-3" onClick={() => navigate("/dashboard/admin")}>Back to Dashboard</button>
        </div>
      </div>
    </div>
  );
}

export function PendingSessions() {
  const { sessions, students, mentors } = useAppData();
  const navigate = useNavigate();
  const pending = sessions.filter((se) => se.status === "pending");

  return (
    <div className="container py-4">
      <div className="card">
        <h3 className="fw-bold mb-3">Pending Sessions ({pending.length})</h3>
        <table className="table table-bordered table-striped">
          <thead><tr><th>Student</th><th>Mentor</th><th>Date</th><th>Topics</th></tr></thead>
          <tbody>
            {pending.length === 0 ? (
              <tr><td colSpan="4" className="text-center text-muted">No pending sessions</td></tr>
            ) : (
              pending.map((se) => {
                const stu = students.find((s) => s.id === se.studentId);
                const men = mentors.find((m) => m.id === se.mentorId);
                return (
                  <tr key={se.id}>
                    <td>{stu ? stu.name : "Unknown"}</td>
                    <td>{men ? men.name : "Unknown"}</td>
                    <td>{se.date}</td>
                    <td>{se.topics}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
        <div>
          <button className="btn btn-secondary mt-3" onClick={() => navigate("/dashboard/admin")}>Back to Dashboard</button>
        </div>
      </div>
    </div>
  );
}

export function Export() {
  const { students, mentors, sessions } = useAppData();
  const [format, setFormat] = useState("csv");
  const navigate = useNavigate();

  function handleExport() {
    if (format === "pdf") {
      window.print();
      return;
    }
    const header = "Student,Enrollment,Department,Mentor,Total Sessions,Status\n";
    const rows = students
      .map((s) => {
        const mentor = mentors.find((m) => m.id === s.mentorId)?.name || "Unassigned";
        const count = sessions.filter((se) => se.studentId === s.id).length;
        return `"${s.name}","${s.enrollment}","${s.dept}","${mentor}",${count},"${s.status || "On Track"}"`;
      })
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "smms_mentoring_report.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="container py-4">
      <div className="card">
        <h3 className="fw-bold mb-3">Export Mentoring Report</h3>
        <div className="mb-3" style={{ maxWidth: "320px" }}>
          <label className="form-label">Choose Format</label>
          <select className="form-select" value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="csv">CSV Spreadsheet (.csv)</option>
            <option value="pdf">Print / Save as PDF</option>
          </select>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-primary" onClick={handleExport}>Download / Export</button>
          <button className="btn btn-secondary" onClick={() => navigate("/dashboard/admin")}>Back to Dashboard</button>
        </div>
      </div>
    </div>
  );
}
