import { useState } from "react";
import { Modal } from "react-bootstrap";
import { useAppData } from "../context/AppData";
import { useNavigate } from "react-router-dom";
import "../App.css";

/* ------------------ Mentors CRUD ------------------ */
export function Mentors() {
  const { mentors, saveMentor, deleteMentor } = useAppData();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", dept: "Computer Science", office: "" });
  const [edit, setEdit] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function save() {
    if (!form.name?.trim() || !form.email?.trim()) {
      setError("Name and email are required.");
      return;
    }
    setError("");
    await saveMentor(form, edit?.id);
    setShow(false);
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold mb-0">Mentors Directory</h3>
        <button
          className="btn btn-success"
          onClick={() => {
            setEdit(null);
            setError("");
            setForm({ name: "", email: "", phone: "", dept: "Computer Science", office: "" });
            setShow(true);
          }}
        >
          + Add Mentor
        </button>
      </div>

      <div className="card mb-3">
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead><tr><th>Name</th><th>Department</th><th>Email</th><th>Phone</th><th>Actions</th></tr></thead>
            <tbody>
              {mentors.map((m) => (
                <tr key={m.id}>
                  <td className="fw-semibold">{m.name}</td>
                  <td>{m.dept || "Computer Science"}</td>
                  <td>{m.email}</td>
                  <td>{m.phone}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-2" onClick={() => { setEdit(m); setError(""); setForm(m); setShow(true); }}>Edit</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => deleteMentor(m.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="d-flex gap-2 flex-wrap">
        <button className="btn btn-outline-primary" onClick={() => navigate("/users/import")}>Bulk Import CSV</button>
        <button className="btn btn-outline-primary" onClick={() => navigate("/users/assign")}>Assign Mentor</button>
        <button className="btn btn-outline-secondary" onClick={() => navigate("/users/roles")}>Roles & Permissions</button>
      </div>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton><Modal.Title>{edit ? "Edit Mentor" : "Add Mentor"}</Modal.Title></Modal.Header>
        <Modal.Body>
          {error && <div className="alert alert-danger py-2 small">{error}</div>}
          <input className="form-control mb-2" placeholder="Full Name" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="form-control mb-2" placeholder="Email" value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="form-control mb-2" placeholder="Phone" value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input className="form-control mb-2" placeholder="Department" value={form.dept || ""} onChange={(e) => setForm({ ...form, dept: e.target.value })} />
          <input className="form-control mb-2" placeholder="Office Room" value={form.office || ""} onChange={(e) => setForm({ ...form, office: e.target.value })} />
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-secondary" onClick={() => setShow(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={save}>Save</button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

/* ------------------ Students CRUD ------------------ */
export function Students() {
  const { students, mentors, saveStudent, deleteStudent } = useAppData();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: "", enrollment: "", email: "", phone: "", dept: "Computer Science", mentorId: "", status: "On Track" });
  const [edit, setEdit] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function save() {
    if (!form.name?.trim() || !form.enrollment?.trim()) {
      setError("Student name and enrollment number are required.");
      return;
    }
    setError("");
    await saveStudent({ ...form, mentorId: form.mentorId ? Number(form.mentorId) : null }, edit?.id);
    setShow(false);
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold mb-0">Students Directory</h3>
        <button
          className="btn btn-success"
          onClick={() => {
            setEdit(null);
            setError("");
            setForm({ name: "", enrollment: "", email: "", phone: "", dept: "Computer Science", mentorId: "", status: "On Track" });
            setShow(true);
          }}
        >
          + Add Student
        </button>
      </div>

      <div className="card mb-3">
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead><tr><th>Name</th><th>Enrollment</th><th>Department</th><th>Mentor</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {students.map((s) => {
                const mentor = mentors.find((m) => m.id === s.mentorId);
                return (
                  <tr key={s.id}>
                    <td className="fw-semibold">{s.name}</td>
                    <td>{s.enrollment}</td>
                    <td>{s.dept}</td>
                    <td>{mentor ? mentor.name : "Unassigned"}</td>
                    <td><span className={`badge ${s.status === "On Track" ? "bg-success" : "bg-warning text-dark"}`}>{s.status || "On Track"}</span></td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => { setEdit(s); setError(""); setForm(s); setShow(true); }}>Edit</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => deleteStudent(s.id)}>Delete</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="d-flex gap-2 flex-wrap">
        <button className="btn btn-outline-primary" onClick={() => navigate("/users/import")}>Bulk Import CSV</button>
        <button className="btn btn-outline-primary" onClick={() => navigate("/users/assign")}>Assign Mentor</button>
        <button className="btn btn-outline-secondary" onClick={() => navigate("/users/roles")}>Roles & Permissions</button>
      </div>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton><Modal.Title>{edit ? "Edit Student" : "Add Student"}</Modal.Title></Modal.Header>
        <Modal.Body>
          {error && <div className="alert alert-danger py-2 small">{error}</div>}
          <input className="form-control mb-2" placeholder="Full Name" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="form-control mb-2" placeholder="Enrollment Number" value={form.enrollment || ""} onChange={(e) => setForm({ ...form, enrollment: e.target.value })} />
          <input className="form-control mb-2" placeholder="Email" value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="form-control mb-2" placeholder="Phone" value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input className="form-control mb-2" placeholder="Department" value={form.dept || ""} onChange={(e) => setForm({ ...form, dept: e.target.value })} />
          <select className="form-select mb-2" value={form.mentorId || ""} onChange={(e) => setForm({ ...form, mentorId: e.target.value })}>
            <option value="">Select Mentor</option>
            {mentors.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
          <select className="form-select" value={form.status || "On Track"} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="On Track">On Track</option>
            <option value="Needs Follow-up">Needs Follow-up</option>
            <option value="At Risk">At Risk</option>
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

/* ------------------ Bulk Import ------------------ */
export function BulkImport() {
  const { bulkImportStudents } = useAppData();
  const [csvText, setCsvText] = useState("name,enrollment,email,dept\nDiya Joshi,24010101088,diya@darshan.ac.in,Computer Science\nArjun Verma,24010101089,arjun@darshan.ac.in,Information Technology");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setCsvText(String(ev.target?.result || ""));
    reader.readAsText(file);
  }

  async function handleImport() {
    const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (lines.length < 2) {
      setMessage("Provide a header row and at least one student row.");
      return;
    }
    const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
    const records = lines.slice(1).map((line) => {
      const cols = line.split(",").map((c) => c.trim());
      const obj = {};
      headers.forEach((h, i) => { obj[h] = cols[i] || ""; });
      return obj;
    }).filter((r) => r.name && r.enrollment);

    if (records.length === 0) {
      setMessage("No valid rows with 'name' and 'enrollment' columns found.");
      return;
    }
    await bulkImportStudents(records);
    setMessage(`Successfully imported ${records.length} student(s)!`);
  }

  return (
    <div className="container py-4">
      <div className="card">
        <h3 className="fw-bold">Bulk Student Import (CSV)</h3>
        <p className="text-muted small">Upload a <code>.csv</code> file or edit the sample CSV below to batch-import students.</p>
        <input type="file" className="form-control mb-3" accept=".csv,.txt" onChange={handleFile} />
        <textarea className="form-control font-monospace mb-3" rows={5} value={csvText} onChange={(e) => setCsvText(e.target.value)} />
        {message && <div className="alert alert-success py-2 small">{message}</div>}
        <div className="d-flex gap-2">
          <button className="btn btn-primary" onClick={handleImport}>Import Students</button>
          <button className="btn btn-secondary" onClick={() => navigate("/users/students")}>Back to Students</button>
        </div>
      </div>
    </div>
  );
}

/* ------------------ Assign Mentor ------------------ */
export function AssignMentor() {
  const { students, mentors, assignMentor } = useAppData();
  const [studentId, setStudentId] = useState(students[0]?.id || "");
  const [mentorId, setMentorId] = useState(mentors[0]?.id || "");
  const [savedMsg, setSavedMsg] = useState("");
  const navigate = useNavigate();

  async function handleAssign(e) {
    e.preventDefault();
    if (!studentId || !mentorId) return;
    await assignMentor(Number(studentId), Number(mentorId));
    const stu = students.find((s) => s.id === Number(studentId));
    const men = mentors.find((m) => m.id === Number(mentorId));
    setSavedMsg(`Assigned ${stu?.name || "Student"} to ${men?.name || "Mentor"}.`);
  }

  return (
    <div className="container py-4">
      <div className="card">
        <h3 className="fw-bold mb-3">Assign Mentor to Student</h3>
        {savedMsg && <div className="alert alert-success py-2 small">{savedMsg}</div>}
        <form className="row g-3" onSubmit={handleAssign}>
          <div className="col-md-6">
            <label className="form-label">Select Student</label>
            <select className="form-select" value={studentId} onChange={(e) => setStudentId(e.target.value)}>
              {students.map((s) => (
                <option key={s.id} value={s.id}>{s.name} ({s.enrollment})</option>
              ))}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label">Select Mentor</label>
            <select className="form-select" value={mentorId} onChange={(e) => setMentorId(e.target.value)}>
              {mentors.map((m) => (
                <option key={m.id} value={m.id}>{m.name} — {m.dept}</option>
              ))}
            </select>
          </div>
          <div className="col-12 d-flex gap-2">
            <button type="submit" className="btn btn-success">Assign Mentor</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate("/users/students")}>Back to Students</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ------------------ Roles & Permissions ------------------ */
export function Roles() {
  const [roles] = useState([
    { id: 1, role: "Admin", canManageUsers: true, canScheduleSessions: true, canViewReports: true },
    { id: 2, role: "Mentor", canManageUsers: false, canScheduleSessions: true, canViewReports: true },
    { id: 3, role: "Student", canManageUsers: false, canScheduleSessions: false, canViewReports: false }
  ]);

  return (
    <div className="container py-4">
      <div className="card">
        <h3 className="fw-bold mb-3">Roles & Permissions Matrix</h3>
        <table className="table table-bordered table-striped">
          <thead><tr><th>Role</th><th>Manage Users</th><th>Manage Sessions</th><th>View Reports</th></tr></thead>
          <tbody>
            {roles.map((r) => (
              <tr key={r.id}>
                <td className="fw-semibold">{r.role}</td>
                <td>{r.canManageUsers ? "Yes" : "No"}</td>
                <td>{r.canScheduleSessions ? "Yes" : "No"}</td>
                <td>{r.canViewReports ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
