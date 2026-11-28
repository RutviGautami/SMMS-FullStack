// src/pages/Users.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import getSessions from "../../data/session.data";
import "./sessions.css";

export function SessionsList({ role }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const [sessions, setSessions] = useState([]);

    useEffect(() => {
        getSessions().then(data => {
            setSessions(data);
        });
    }, []);

    const [form, setForm] = useState({
        StudentMentorID: "",
        DateOfMentoring: "",
        ScheduledMeetingDate: "",
        NextMentoringDate: "",
        IssuesDiscussed: "",
        MentoringMeetingAgenda: "",
        AttendanceStatus: "",
        AbsentRemarks: "",
        IsParentPresent: false,
        ParentName: "",
        ParentMobileNo: "",
        StudentsOpinion: "",
        ParentsOpinion: "",
        StaffOpinion: "",
        StressLevel: "",
        LearnerType: "",
        MentoringDocument: "",
        Description: ""
    });

    const [edit, setEdit] = useState(null);

    async function save() {
        const url = edit
            ? `http://localhost:5000/studentMentorings/${edit.StudentMentoringID}`
            : "http://localhost:5000/studentMentorings";

        const method = edit ? "PUT" : "POST";

        const res = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            body: JSON.stringify(form)
        });

        const result = await res.json();

        if (!result.error) {
            getSessions().then(setSessions);
            setEdit(null);
            setForm({
                StudentMentorID: "",
                DateOfMentoring: "",
                ScheduledMeetingDate: "",
                NextMentoringDate: "",
                IssuesDiscussed: "",
                MentoringMeetingAgenda: "",
                AttendanceStatus: "",
                AbsentRemarks: "",
                IsParentPresent: false,
                ParentName: "",
                ParentMobileNo: "",
                StudentsOpinion: "",
                ParentsOpinion: "",
                StaffOpinion: "",
                StressLevel: "",
                LearnerType: "",
                MentoringDocument: "",
                Description: ""
            });
        } else {
            alert(result.message);
        }
    }

    async function deleteSession(id) {
        await fetch(`http://localhost:5000/studentMentorings/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });

        getSessions().then(setSessions);
    }

    return (
        <div className="session-container">
            <div className="leftsection" align="center">
                {role === "admin" && (
                    <button className="btn" onClick={() => navigate(`/${role}/sessions/reminders`)}>Reminders</button>
                )}

            <h3>sessions</h3>

            {/* Inline Form */}
            <div className="card p-3 mb-3">
                <h5>{edit ? "Edit Session" : "Add Session"}</h5>

                <input
                    className="form-control mb-2"
                    placeholder="StudentMentorID"
                    value={form.StudentMentorID}
                    onChange={e => setForm({ ...form, StudentMentorID: e.target.value })}
                />

                <input
                    type="date"
                    className="form-control mb-2"
                    placeholder="DateOfMentoring"
                    value={form.DateOfMentoring || ""}
                    onChange={e => setForm({ ...form, DateOfMentoring: e.target.value })}
                />

                <input
                    type="date"
                    className="form-control mb-2"
                    placeholder="ScheduledMeetingDate"
                    value={form.ScheduledMeetingDate || ""}
                    onChange={e => setForm({ ...form, ScheduledMeetingDate: e.target.value })}
                />

                <input
                    type="date"
                    className="form-control mb-2"
                    placeholder="NextMentoringDate"
                    value={form.NextMentoringDate || ""}
                    onChange={e => setForm({ ...form, NextMentoringDate: e.target.value })}
                />

                <input
                    className="form-control mb-2"
                    placeholder="IssuesDiscussed"
                    value={form.IssuesDiscussed}
                    onChange={e => setForm({ ...form, IssuesDiscussed: e.target.value })}
                />

                <input
                    className="form-control mb-2"
                    placeholder="MentoringMeetingAgenda"
                    value={form.MentoringMeetingAgenda}
                    onChange={e => setForm({ ...form, MentoringMeetingAgenda: e.target.value })}
                />

                <input
                    className="form-control mb-2"
                    placeholder="AttendanceStatus"
                    value={form.AttendanceStatus}
                    onChange={e => setForm({ ...form, AttendanceStatus: e.target.value })}
                />

                <input
                    className="form-control mb-2"
                    placeholder="AbsentRemarks"
                    value={form.AbsentRemarks || ""}
                    onChange={e => setForm({ ...form, AbsentRemarks: e.target.value })}
                />

                <div className="row mb-2">
                    <input
                        type="checkbox"
                        className="form-check-input ms-3 col-1"
                        checked={form.IsParentPresent}
                        onChange={e => setForm({ ...form, IsParentPresent: e.target.checked })}
                    />
                    <div className="form-check-label ms-2 col-2 text-bg-light" style={{ borderRadius: "10px", padding: "0px 30px" }}>
                        Parent Present
                    </div>
                </div>

                <input
                    className="form-control mb-2"
                    placeholder="ParentName"
                    value={form.ParentName || ""}
                    onChange={e => setForm({ ...form, ParentName: e.target.value })}
                />

                <input
                    className="form-control mb-2"
                    placeholder="ParentMobileNo"
                    value={form.ParentMobileNo || ""}
                    onChange={e => setForm({ ...form, ParentMobileNo: e.target.value })}
                />

                <input
                    className="form-control mb-2"
                    placeholder="StudentsOpinion"
                    value={form.StudentsOpinion}
                    onChange={e => setForm({ ...form, StudentsOpinion: e.target.value })}
                />

                <input
                    className="form-control mb-2"
                    placeholder="ParentsOpinion"
                    value={form.ParentsOpinion || ""}
                    onChange={e => setForm({ ...form, ParentsOpinion: e.target.value })}
                />

                <input
                    className="form-control mb-2"
                    placeholder="StaffOpinion"
                    value={form.StaffOpinion}
                    onChange={e => setForm({ ...form, StaffOpinion: e.target.value })}
                />

                <input
                    className="form-control mb-2"
                    placeholder="StressLevel"
                    value={form.StressLevel}
                    onChange={e => setForm({ ...form, StressLevel: e.target.value })}
                />

                <input
                    className="form-control mb-2"
                    placeholder="LearnerType"
                    value={form.LearnerType}
                    onChange={e => setForm({ ...form, LearnerType: e.target.value })}
                />

                <input
                    className="form-control mb-2"
                    placeholder="MentoringDocument"
                    value={form.MentoringDocument}
                    onChange={e => setForm({ ...form, MentoringDocument: e.target.value })}
                />

                <textarea
                    className="form-control mb-2"
                    placeholder="Description"
                    value={form.Description}
                    onChange={e => setForm({ ...form, Description: e.target.value })}
                />

                <button
                    className="btn btn-primary me-2"
                    onClick={save}
                    disabled={!form.StudentMentorID || !form.DateOfMentoring}
                >
                    Save
                </button>

                {edit && (
                    <button
                        className="btn btn-secondary"
                        onClick={() => {
                            setEdit(null);
                            setForm({
                                StudentMentorID: "",
                                DateOfMentoring: "",
                                ScheduledMeetingDate: "",
                                NextMentoringDate: "",
                                IssuesDiscussed: ""
                            });
                        }}
                    >
                        Cancel
                    </button>
                )}
            </div>

            {/* Table */}
            <table className="table table-bordered table-striped">
                <thead>
                    <tr>
                        <th>Mentoring ID</th>
                        <th>Student Mentor ID</th>
                        <th>Date of Mentoring</th>
                        <th>Issues Discussed</th>
                        <th>Details</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {sessions.map(s => (
                        <tr key={s.StudentMentoringID}>
                            <td>{s.StudentMentoringID}</td>
                            <td>{s.StudentMentorID}</td>

                            <td>
                                {s.DateOfMentoring
                                    ? new Date(s.DateOfMentoring).toLocaleDateString()
                                    : "-"}
                            </td>

                            <td>{s.IssuesDiscussed}</td>

                            <td>
                                <button
                                    className="btn btn-sm btn-primary"
                                    onClick={() => {
                                        if (role === "admin") {
                                            navigate(`/admin/session/${s.StudentMentoringID}`);
                                        } else {
                                            navigate(`/${role}/${id}/session/${s.StudentMentoringID}`);
                                        }
                                    }}
                                >
                                    View Details
                                </button>
                            </td>

                            <td>
                                <button
                                    className="btn btn-sm btn-info me-2"
                                    onClick={() => {
                                        setEdit(s);
                                        setForm({
                                            ...s,
                                            DateOfMentoring: s.DateOfMentoring?.split("T")[0],
                                            ScheduledMeetingDate: s.ScheduledMeetingDate?.split("T")[0],
                                            NextMentoringDate: s.NextMentoringDate?.split("T")[0]
                                        });
                                    }}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => deleteSession(s.StudentMentoringID)}
                                >
                                    Delete
                                </button>
                            </td>

                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </div>
    );
}