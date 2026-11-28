import { useState } from "react";
import { Modal } from "react-bootstrap";
import { useAppData } from "../context/AppData";
import { useNavigate } from "react-router-dom";
import "../App.css";

export function SessionsList() {
  const { students, mentors, sessions, saveSession, deleteSession } = useAppData();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ studentId: "", mentorId: "", date: "", topics: "", action: "", status: "pending" });
  const [edit, setEdit] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function save() {
    if (!form.studentId || !form.date || !form.topics?.trim()) {
      setError("Student, date, and topics are required.");
      return;
    }
    setError("");
    await saveSession(
      {
        ...form,
        studentId: Number(form.studentId),
        mentorId: Number(form.mentorId || students.find((s) => s.id === Number(form.studentId))?.mentorId || mentors[0]?.id || 101)
      },
      edit?.id
    );
    setShow(false);
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold mb-0">Mentoring Sessions</h3>
        <button
          className="btn btn-success"
          onClick={() => {
            setEdit(null);
            setError("");
            setForm({
              studentId: students[0]?.id || "",
              mentorId: mentors[0]?.id || "",
              date: new Date().toISOString().slice(0, 10),
              topics: "",
              action: "",
              status: "pending"
            });
            setShow(true);
          }}
        >
          + Schedule Session
        </button>
      </div>

      <div className="card mb-3">
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead>
              <tr><th>Student</th><th>Mentor</th><th>Date</th><th>Topics</th><th>Action Points</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {sessions.map((s) => {
                const stu = students.find((x) => x.id === Number(s.studentId));
                const men = mentors.find((x) => x.id === Number(s.mentorId));
                return (
                  <tr key={s.id}>
                    <td className="fw-semibold">{stu ? stu.name : "Unknown"}</td>
                    <td>{men ? men.name : "Assigned Mentor"}</td>
                    <td>{s.date}</td>
                    <td>{s.topics}</td>
                    <td>{s.action || "—"}</td>
                    <td>
                      <span className={`badge ${s.status === "completed" ? "bg-success" : "bg-warning text-dark"}`}>
                        {s.status || "pending"}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => { setEdit(s); setError(""); setForm(s); setShow(true); }}>Edit</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => deleteSession(s.id)}>Delete</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="d-flex gap-2 flex-wrap">
        <button className="btn btn-outline-primary" onClick={() => navigate("/sessions/details")}>Session Details</button>
        <button className="btn btn-outline-primary" onClick={() => navigate("/sessions/upload")}>Upload Docs</button>
        <button className="btn btn-outline-primary" onClick={() => navigate("/sessions/history")}>Session History</button>
        <button className="btn btn-outline-secondary" onClick={() => navigate("/sessions/reminders")}>Reminders</button>
      </div>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton><Modal.Title>{edit ? "Edit Session" : "Schedule Session"}</Modal.Title></Modal.Header>
        <Modal.Body>
          {error && <div className="alert alert-danger py-2 small">{error}</div>}
          <label className="form-label small">Student</label>
          <select className="form-select mb-2" value={form.studentId || ""} onChange={(e) => setForm({ ...form, studentId: Number(e.target.value) })}>
            <option value="">Select Student</option>
            {students.map((stu) => <option key={stu.id} value={stu.id}>{stu.name}</option>)}
          </select>
          <label className="form-label small">Mentor</label>
          <select className="form-select mb-2" value={form.mentorId || ""} onChange={(e) => setForm({ ...form, mentorId: Number(e.target.value) })}>
            <option value="">Select Mentor</option>
            {mentors.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
          <label className="form-label small">Date</label>
          <input className="form-control mb-2" type="date" value={form.date || ""} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <label className="form-label small">Topics Discussed</label>
          <textarea className="form-control mb-2" placeholder="Topics" value={form.topics || ""} onChange={(e) => setForm({ ...form, topics: e.target.value })} />
          <label className="form-label small">Action Items</label>
          <input className="form-control mb-2" placeholder="Action Points" value={form.action || ""} onChange={(e) => setForm({ ...form, action: e.target.value })} />
          <label className="form-label small">Status</label>
          <select className="form-select" value={form.status || "pending"} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-secondary" onClick={() => setShow(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={save}>Save</button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

/* ------------------ Session Details ------------------ */
export function SessionDetails() {
  return <SessionsList />;
}

/* ------------------ Upload Documents ------------------ */
export function UploadDocs() {
  const [files, setFiles] = useState([
    { id: 1, name: "MidSem_Progress_Guidelines.pdf", uploadedAt: "2026-09-10" }
  ]);
  const navigate = useNavigate();

  function handleUpload(e) {
    const uploaded = Array.from(e.target.files).map((f) => ({
      id: Date.now() + Math.random(),
      name: f.name,
      uploadedAt: new Date().toISOString().slice(0, 10)
    }));
    setFiles([...files, ...uploaded]);
  }

  return (
    <div className="container py-4">
      <div className="card">
        <h3 className="fw-bold mb-3">Session Documents</h3>
        <input type="file" className="form-control mb-3" multiple onChange={handleUpload} />
        <table className="table table-bordered table-striped">
          <thead><tr><th>File Name</th><th>Uploaded</th><th>Actions</th></tr></thead>
          <tbody>
            {files.map((f) => (
              <tr key={f.id}>
                <td>{f.name}</td>
                <td>{f.uploadedAt}</td>
                <td>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => setFiles(files.filter((x) => x.id !== f.id))}>Delete</button>
                </td>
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

/* ------------------ History ------------------ */
export function History() {
  const { sessions, students, mentors } = useAppData();
  const navigate = useNavigate();

  return (
    <div className="container py-4">
      <div className="card">
        <h3 className="fw-bold mb-3">Complete Session History</h3>
        <table className="table table-bordered table-striped">
          <thead>
            <tr><th>Date</th><th>Student</th><th>Mentor</th><th>Topics</th><th>Status</th></tr>
          </thead>
          <tbody>
            {sessions.map((s) => {
              const stu = students.find((x) => x.id === Number(s.studentId));
              const men = mentors.find((m) => m.id === Number(s.mentorId));
              return (
                <tr key={s.id}>
                  <td>{s.date}</td>
                  <td>{stu ? stu.name : "Unknown"}</td>
                  <td>{men ? men.name : "Unknown"}</td>
                  <td>{s.topics}</td>
                  <td><span className={`badge ${s.status === "completed" ? "bg-success" : "bg-warning text-dark"}`}>{s.status}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div>
          <button className="btn btn-secondary mt-3" onClick={() => navigate("/dashboard/admin")}>Back to Dashboard</button>
        </div>
      </div>
    </div>
  );
}

/* ------------------ Reminders ------------------ */
export function Reminders() {
  const { reminders, addReminder, deleteReminder } = useAppData();
  const [form, setForm] = useState({ date: "", note: "", priority: "Medium" });
  const navigate = useNavigate();

  async function handleAdd() {
    if (!form.date || !form.note.trim()) return;
    await addReminder(form);
    setForm({ date: "", note: "", priority: "Medium" });
  }

  return (
    <div className="container py-4">
      <div className="card">
        <h3 className="fw-bold mb-3">Mentoring Reminders</h3>
        <div className="row g-2 mb-3">
          <div className="col-md-3">
            <input type="date" className="form-control" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>
          <div className="col-md-5">
            <input type="text" className="form-control" placeholder="Reminder note" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </div>
          <div className="col-md-2">
            <select className="form-select" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100" onClick={handleAdd}>Add</button>
          </div>
        </div>

        <table className="table table-bordered table-striped">
          <thead><tr><th>Date</th><th>Note</th><th>Priority</th><th>Actions</th></tr></thead>
          <tbody>
            {reminders.map((r) => (
              <tr key={r.id}>
                <td>{r.date}</td>
                <td>{r.note}</td>
                <td><span className="badge bg-secondary">{r.priority || "Medium"}</span></td>
                <td>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => deleteReminder(r.id)}>Delete</button>
                </td>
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
