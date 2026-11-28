import { useAppData } from "../context/AppData";
import { useParams, useNavigate } from "react-router-dom";
import "../App.css";

/* ------------------ Admin Dashboard ------------------ */
export function AdminDashboard() {
  const { mentors, students, sessions, feedbacks, reminders } = useAppData();
  const navigate = useNavigate();

  const pendingCount = sessions.filter((s) => s.status === "pending").length;
  const atRiskCount = students.filter((s) => s.status === "At Risk" || s.status === "Needs Follow-up").length;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h3 className="mb-0 fw-bold">Admin Dashboard</h3>
        <div className="d-flex gap-2">
          <button className="btn btn-sm btn-primary" onClick={() => navigate("/users/assign")}>Assign Mentor</button>
          <button className="btn btn-sm btn-outline-primary" onClick={() => navigate("/reports/export")}>Export Report</button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="row g-3">
        <div className="col-6 col-md-3">
          <div className="stat-card">
            <div className="text-muted small fw-semibold">Total Mentors</div>
            <div className="fs-2 fw-bold text-primary">{mentors.length}</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="stat-card">
            <div className="text-muted small fw-semibold">Total Students</div>
            <div className="fs-2 fw-bold text-success">{students.length}</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="stat-card">
            <div className="text-muted small fw-semibold">Pending Sessions</div>
            <div className="fs-2 fw-bold text-warning">{pendingCount}</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="stat-card">
            <div className="text-muted small fw-semibold">Student Alerts / Feedback</div>
            <div className="fs-2 fw-bold text-danger">{atRiskCount} <span className="fs-6 text-muted fw-normal">/ {feedbacks.length} reviews</span></div>
          </div>
        </div>
      </div>

      {/* Mentors list */}
      <div className="card mt-4">
        <h5 className="fw-bold mb-3">Mentors Overview</h5>
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead>
              <tr><th>Name</th><th>Department</th><th>Email</th><th>Assigned Students</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {mentors.map((m) => {
                const assignedCount = students.filter((s) => s.mentorId === m.id).length;
                return (
                  <tr key={m.id}>
                    <td className="fw-semibold">{m.name}</td>
                    <td>{m.dept}</td>
                    <td>{m.email}</td>
                    <td><span className="badge bg-primary">{assignedCount}</span></td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary" onClick={() => navigate(`/dashboard/mentor/${m.id}`)}>
                        View Dashboard
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Students list */}
      <div className="card mt-4">
        <h5 className="fw-bold mb-3">Students Overview</h5>
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead>
              <tr><th>Name</th><th>Enrollment</th><th>Department</th><th>Mentor</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {students.map((s) => {
                const mentor = mentors.find((m) => m.id === s.mentorId);
                return (
                  <tr key={s.id}>
                    <td className="fw-semibold">{s.name}</td>
                    <td>{s.enrollment}</td>
                    <td>{s.dept}</td>
                    <td>{mentor ? mentor.name : "Not Assigned"}</td>
                    <td>
                      <span className={`badge ${s.status === "On Track" ? "bg-success" : s.status === "At Risk" ? "bg-danger" : "bg-warning text-dark"}`}>
                        {s.status || "On Track"}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary" onClick={() => navigate(`/dashboard/student/${s.id}`)}>
                        View Dashboard
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {reminders.length > 0 && (
        <div className="card mt-4">
          <h5 className="fw-bold mb-2">Upcoming Mentoring Reminders</h5>
          <ul className="list-group">
            {reminders.map((r) => (
              <li key={r.id} className="list-group-item d-flex justify-content-between align-items-center">
                <span><strong>{r.date}:</strong> {r.note}</span>
                <span className="badge bg-secondary">{r.priority || "Normal"}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ------------------ Mentor Dashboard ------------------ */
export function MentorDashboard() {
  const { sessions, students, mentors, currentUser } = useAppData();
  const { id } = useParams();
  const navigate = useNavigate();

  const mentorId = Number(id) || currentUser?.mentorId || mentors[0]?.id;
  const mentor = mentors.find((m) => m.id === mentorId) || mentors[0];
  const mentees = students.filter((s) => s.mentorId === mentor?.id);
  const mentorSessions = sessions.filter((se) => {
    const stu = students.find((stu) => stu.id === se.studentId);
    return se.mentorId === mentor?.id || (stu && stu.mentorId === mentor?.id);
  });

  if (!mentor) {
    return <div className="container py-4"><p>No mentors found.</p></div>;
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <div>
          <h3 className="fw-bold mb-0">Mentor Dashboard</h3>
          <div className="text-muted small">{mentor.name} — {mentor.dept} ({mentor.office || "Faculty Block"})</div>
        </div>
        <select
          className="form-select w-auto"
          value={mentor.id}
          onChange={(e) => navigate(`/dashboard/mentor/${e.target.value}`)}
        >
          {mentors.map((m) => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
      </div>

      <div className="card mb-4">
        <h5 className="fw-bold mb-3">Assigned Mentees ({mentees.length})</h5>
        {mentees.length === 0 ? (
          <p className="text-muted mb-0">No students assigned to this mentor yet.</p>
        ) : (
          <ul className="list-group">
            {mentees.map((s) => (
              <li key={s.id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <strong>{s.name}</strong> <span className="text-muted small">({s.enrollment})</span>
                </div>
                <div className="d-flex gap-2 align-items-center">
                  <span className={`badge ${s.status === "On Track" ? "bg-success" : "bg-warning text-dark"}`}>{s.status || "On Track"}</span>
                  <button className="btn btn-sm btn-outline-primary" onClick={() => navigate(`/dashboard/student/${s.id}`)}>
                    Profile
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="card">
        <h5 className="fw-bold mb-3">Mentoring Sessions ({mentorSessions.length})</h5>
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead><tr><th>Student</th><th>Date</th><th>Topics</th><th>Action Points</th><th>Status</th></tr></thead>
            <tbody>
              {mentorSessions.length === 0 ? (
                <tr><td colSpan="5" className="text-center text-muted">No sessions recorded.</td></tr>
              ) : (
                mentorSessions.map((se) => {
                  const stu = students.find((stu) => stu.id === se.studentId);
                  return (
                    <tr key={se.id}>
                      <td>{stu ? stu.name : "Unknown"}</td>
                      <td>{se.date}</td>
                      <td>{se.topics}</td>
                      <td>{se.action || "—"}</td>
                      <td>
                        <span className={`badge ${se.status === "completed" ? "bg-success" : "bg-warning text-dark"}`}>
                          {se.status || "pending"}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ------------------ Student Dashboard ------------------ */
export function StudentDashboard() {
  const { id } = useParams();
  const { students, mentors, sessions, feedbacks, currentUser } = useAppData();
  const navigate = useNavigate();

  const studentId = Number(id) || currentUser?.studentId || students[0]?.id;
  const student = students.find((s) => s.id === studentId) || students[0];
  const mentor = mentors.find((m) => m.id === student?.mentorId);
  const history = sessions.filter((se) => se.studentId === student?.id);
  const studentFeedback = feedbacks.filter((f) => f.studentId === student?.id || f.student === student?.name);

  if (!student) {
    return <p className="container py-4">Student not found</p>;
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <div>
          <h3 className="fw-bold mb-0">Student Dashboard</h3>
          <div className="text-muted small">{student.name} ({student.enrollment}) — {student.dept}</div>
        </div>
        <select
          className="form-select w-auto"
          value={student.id}
          onChange={(e) => navigate(`/dashboard/student/${e.target.value}`)}
        >
          {students.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>

      <div className="card mb-4">
        <h5 className="fw-bold mb-2">Assigned Mentor Info</h5>
        {mentor ? (
          <div className="row">
            <div className="col-md-4"><strong>Name:</strong> {mentor.name}</div>
            <div className="col-md-4"><strong>Email:</strong> {mentor.email}</div>
            <div className="col-md-4"><strong>Office:</strong> {mentor.office || "Faculty Block"}</div>
          </div>
        ) : (
          <p className="mb-0 text-muted">No mentor assigned</p>
        )}
      </div>

      <div className="card mb-4">
        <h5 className="fw-bold mb-3">Meeting History</h5>
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead>
              <tr><th>Date</th><th>Topics</th><th>Action Points</th><th>Status</th></tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr><td colSpan="4" className="text-center text-muted">No sessions yet</td></tr>
              ) : (
                history.map((h) => (
                  <tr key={h.id}>
                    <td>{h.date}</td>
                    <td>{h.topics}</td>
                    <td>{h.action}</td>
                    <td>
                      <span className={`badge ${h.status === "completed" ? "bg-success" : "bg-warning text-dark"}`}>
                        {h.status || "pending"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h5 className="fw-bold mb-3">Mentor Feedback</h5>
        {studentFeedback.length === 0 ? (
          <p className="text-muted mb-0">No feedback recorded yet.</p>
        ) : (
          <ul className="list-group">
            {studentFeedback.map((f) => (
              <li key={f.id} className="list-group-item d-flex justify-content-between align-items-center">
                <span><strong>{f.authorRole}:</strong> {f.content}</span>
                <span className="badge bg-primary">{f.rating}/5 ★</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
