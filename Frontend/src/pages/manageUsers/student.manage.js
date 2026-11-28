// src/pages/Users.jsx
import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./manage.css";
import getstudents from "../../data/student.data";

export function Students() {
    const navigate = useNavigate();
    const [students, setStudents] = useState([]);
    const [form, setForm] = useState({
        StudentName: "",
        EnrollmentNo: "",
        EmailAddress: "",
        MobileNo: "",
        Description: "",
        Password: ""
    });
    const [edit, setEdit] = useState(null);

    useEffect(() => {
        getstudents().then(data => {
            setStudents(data);
        });
    }, []);

    async function save() {
        const url = edit
            ? `http://localhost:5000/students/${edit.StudentID}`
            : `http://localhost:5000/students`;

        const method = edit ? "PUT" : "POST";

        const res = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            body: JSON.stringify(form)
        });

        const result = await res.json();

        if (!result.error) {
            getstudents().then(data => setStudents(data));
        }

        setForm({
            StudentName: "",
            EnrollmentNo: "",
            EmailAddress: "",
            MobileNo: "",
            Description: "",
            Password: ""
        });

        setEdit(null);
    }

    async function deleteStudent(id) {
        await fetch(`http://localhost:5000/students/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });

        getstudents().then(data => setStudents(data));
    }

    return (
        <div className="managment-container">
            <div className="rightsection" align="center" >
                <div className="buttoncontainer" style={{ textAlign: "center" }}>
                    <button className="btn btn-info me-2 pl-5" onClick={() => navigate("/admin/users/mentors")}>Mentors</button>
                    <button className="btn btn-info me-2 pl-5" onClick={() => navigate("/admin/users/students")}>Students</button>
                    <button className="btn btn-info me-2 pl-5" onClick={() => navigate("/admin/users/assign")}>Assign Mentor</button>
                    <button className="btn btn-info" onClick={() => navigate("/admin/users/roles")}>Roles</button>
                </div>
                <h3>Students</h3>

                {/* Inline Form */}
                <div className="card p-3 mb-3">
                    <h5>{edit ? "Edit Student" : "Add Student"}</h5>
                    <input className="form-control mb-2" placeholder="Name"
                        value={form.StudentName} onChange={e => setForm({ ...form, StudentName: e.target.value })} />
                    <input className="form-control mb-2" placeholder="Enrollment No"
                        value={form.EnrollmentNo} onChange={e => setForm({ ...form, EnrollmentNo: e.target.value })} />
                    <input className="form-control mb-2" placeholder="Email"
                        value={form.EmailAddress} onChange={e => setForm({ ...form, EmailAddress: e.target.value })} />
                    <input type="number" className="form-control mb-2" placeholder="Phone"
                        value={form.MobileNo} onChange={e => setForm({ ...form, MobileNo: e.target.value })} />
                    <textarea className="form-control mb-2" placeholder="Description"
                        value={form.Description} onChange={e => setForm({ ...form, Description: e.target.value })} />
                    <input type="password" className="form-control mb-2" placeholder="Password"
                        value={form.Password} onChange={e => setForm({ ...form, Password: e.target.value })} />
                    <button className="btn btn-primary me-2" onClick={save}>Save</button>
                    {edit && <button className="btn btn-secondary" onClick={() => { setEdit(null); setForm({ StudentName: "", EnrollmentNo: "", EmailAddress: "", MobileNo: "", Description: "", Password: "" }); }}>Cancel</button>}
                </div>

                {/* Table */}
                <table className="table table-bordered table-striped">
                    <thead><tr><th>Name</th><th>Enrollment</th><th>Email</th><th>Phone</th><th>Description</th><th>Actions</th></tr></thead>
                    <tbody>
                        {students.map(s => (
                            <tr key={s.StudentID}>
                                <td>{s.StudentName}</td>
                                <td>{s.EnrollmentNo}</td>
                                <td>{s.EmailAddress}</td>
                                <td>{s.MobileNo}</td>
                                <td>{s.Description || "—"}</td>
                                <td>
                                    <button className="btn btn-sm btn-info me-2" onClick={() => { setEdit(s); setForm(s); }}>Edit</button>
                                    <button className="btn btn-sm btn-danger" onClick={() => deleteStudent(s.StudentID)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}