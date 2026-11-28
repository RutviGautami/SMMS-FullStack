import { useState } from "react";
import { Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useAppData } from "../context/AppData";
import "../App.css";

function FeedbackView({ filterRole, title }) {
  const { feedbacks, students, mentors, saveFeedback, deleteFeedback } = useAppData();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ studentId: "", mentorId: "", authorRole: filterRole || "Mentor", content: "", rating: 5 });
  const [edit, setEdit] = useState(null);
  const navigate = useNavigate();

  const visible = filterRole ? feedbacks.filter((f) => f.authorRole === filterRole) : feedbacks;

  async function save() {
    if (!form.content?.trim()) return;
    const stu = students.find((s) => s.id === Number(form.studentId));
    const men = mentors.find((m) => m.id === Number(form.mentorId));
    await saveFeedback(
      {
        ...form,
        student: stu?.name || form.student || "General",
        mentor: men?.name || form.mentor || "Faculty Mentor",
        authorRole: filterRole || form.authorRole || "Mentor",
        rating: Number(form.rating || 5)
      },
      edit?.id
    );
    setShow(false);
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold mb-0">{title}</h3>
        <button
          className="btn btn-success"
          onClick={() => {
            setEdit(null);
            setForm({
              studentId: students[0]?.id || "",
              mentorId: mentors[0]?.id || "",
              authorRole: filterRole || "Mentor",
              content: "",
              rating: 5
            });
            setShow(true);
          }}
        >
          + Add Feedback
        </button>
      </div>

      <div className="card mb-3">
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead><tr><th>Student</th><th>Mentor</th><th>Role</th><th>Feedback</th><th>Rating</th><th>Actions</th></tr></thead>
            <tbody>
              {visible.length === 0 ? (
                <tr><td colSpan="6" className="text-center text-muted">No feedback entries yet.</td></tr>
              ) : (
                visible.map((f) => (
                  <tr key={f.id}>
                    <td className="fw-semibold">{f.student}</td>
                    <td>{f.mentor}</td>
                    <td><span className="badge bg-info text-dark">{f.authorRole}</span></td>
                    <td>{f.content}</td>
                    <td><span className="badge bg-primary">{f.rating}/5 ★</span></td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => { setEdit(f); setForm(f); setShow(true); }}>Edit</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => deleteFeedback(f.id)}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="d-flex gap-2 flex-wrap">
        <button className="btn btn-outline-primary" onClick={() => navigate("/feedback/mentor")}>Mentor Feedback</button>
        <button className="btn btn-outline-primary" onClick={() => navigate("/feedback/student")}>Student Feedback</button>
        <button className="btn btn-outline-primary" onClick={() => navigate("/feedback/summary")}>Feedback Summary</button>
        <button className="btn btn-outline-secondary" onClick={() => navigate("/feedback/reviews")}>All Reviews</button>
      </div>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton><Modal.Title>{edit ? "Edit Feedback" : "Add Feedback"}</Modal.Title></Modal.Header>
        <Modal.Body>
          <select className="form-select mb-2" value={form.studentId || ""} onChange={(e) => setForm({ ...form, studentId: Number(e.target.value) })}>
            <option value="">Select Student</option>
            {students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <select className="form-select mb-2" value={form.mentorId || ""} onChange={(e) => setForm({ ...form, mentorId: Number(e.target.value) })}>
            <option value="">Select Mentor</option>
            {mentors.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
          <textarea className="form-control mb-2" placeholder="Feedback remarks..." value={form.content || ""} onChange={(e) => setForm({ ...form, content: e.target.value })} />
          <label className="form-label small">Rating (1 - 5)</label>
          <input className="form-control" type="number" min="1" max="5" value={form.rating || 5} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-secondary" onClick={() => setShow(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={save}>Save</button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export function MentorFeedback() {
  return <FeedbackView filterRole="Mentor" title="Mentor Feedback" />;
}

export function StudentFeedback() {
  return <FeedbackView filterRole="Student" title="Student Feedback" />;
}

export function Reviews() {
  return <FeedbackView filterRole={null} title="All Feedback & Reviews" />;
}

export function SummaryReport() {
  const { feedbacks } = useAppData();
  const navigate = useNavigate();
  const avg = feedbacks.length > 0 ? (feedbacks.reduce((sum, f) => sum + Number(f.rating || 0), 0) / feedbacks.length).toFixed(2) : "0.00";

  return (
    <div className="container py-4">
      <div className="card">
        <h3 className="fw-bold mb-3">Feedback Summary Report</h3>
        <div className="row g-3 mb-4">
          <div className="col-md-4"><div className="stat-card"><div className="text-muted small">Total Reviews</div><div className="fs-2 fw-bold text-primary">{feedbacks.length}</div></div></div>
          <div className="col-md-4"><div className="stat-card"><div className="text-muted small">Average Rating</div><div className="fs-2 fw-bold text-success">{avg} / 5</div></div></div>
          <div className="col-md-4"><div className="stat-card"><div className="text-muted small">5-Star Reviews</div><div className="fs-2 fw-bold text-warning">{feedbacks.filter((f) => Number(f.rating) === 5).length}</div></div></div>
        </div>
        <button className="btn btn-secondary w-auto" onClick={() => navigate("/feedback/mentor")}>Back to Feedback</button>
      </div>
    </div>
  );
}
