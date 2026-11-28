// src/pages/Users.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import getAssigned from "../../data/stuMen.data";
import getStaff from "../../data/mentor.data";
import getstudents from "../../data/student.data";
import "./manage.css";

/* ------------------ Assign Mentor ------------------ */
export function AssignMentor() {
    const navigate = useNavigate();
    const [stumen, setStumen] = useState([]);
    const [mentors, setMentors] = useState([]);
    const [students, setStudents] = useState([]);
    const [studentId, setStudentId] = useState("");
    const [mentorId, setMentorId] = useState("");
    const [description, setDescription] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    useEffect(() => {
        getAssigned().then(data => {
            setStumen(data);
        });
    }, []);

    useEffect(() => {
        getstudents().then(data => {
            setStudents(data);
        });
    }, []);

    useEffect(() => {
        getStaff().then(data => {
            setMentors(data);
        });
    }, []);

    async function assignMentortostudent(e) {

        if (!studentId || !mentorId) {
            alert("Please select both student and mentor");
            return;
        }

        const res = await fetch("http://localhost:5000/studentMentors", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            body: JSON.stringify({
                StudentID: studentId,
                StaffID: mentorId,
                FromDate: fromDate,
                ToDate: toDate,
                Description: description
            })
        });

        const result = await res.json();

        if (!result.error) {
            getAssigned().then(data => setStumen(data));
            setStudentId("");
            setMentorId("");
            setFromDate("");
            setToDate("");
            setDescription("");
        } else {
            alert(result.message);
        }
    }

    async function deleteAssignment(id) {

        if (!window.confirm("Delete this assignment?")) return;

        const res = await fetch(`http://localhost:5000/studentMentors/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });

        const result = await res.json();

        if (!result.error) {
            getAssigned().then(data => setStumen(data));
        } else {
            alert(result.message);
        }
    }


    return (
        <div className="managment-container" align="center">
            <div className="rightsection" align="center">
                <div className="buttoncontainer col-10" style={{ textAlign: "center" }}>
                    <button className="btn btn-info me-2 pl-5" onClick={() => navigate("/admin/users/mentors")}>Mentors</button>
                    <button className="btn btn-info me-2 pl-5" onClick={() => navigate("/admin/users/students")}>Students</button>
                    <button className="btn btn-info me-2 pl-5" onClick={() => navigate("/admin/users/assign")}>Assign Mentor</button>
                    <button className="btn btn-info" onClick={() => navigate("/admin/users/roles")}>Roles</button>
                </div>
                <h3>Assign Mentor</h3>
                <form className="row g-3" onSubmit={assignMentortostudent} align="center">
                    <div className="col-md-1"></div>
                    <div className="col-md-5">
                        <label className="form-label">Select Student</label>
                        <select
                            className="form-select"
                            value={studentId}
                            onChange={(e) => setStudentId(e.target.value)}
                        >
                            <option value="">Select Student</option>
                            {students.map(s => (
                                <option key={s.StudentID} value={s.StudentID}>
                                    {s.StudentName}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-5">
                        <label className="form-label">Select Mentor</label>
                        <select
                            className="form-select"
                            value={mentorId}
                            onChange={(e) => setMentorId(e.target.value)}
                        >
                            <option value="">Select Mentor</option>
                            {mentors.map(m => (
                                <option key={m.StaffID} value={m.StaffID}>
                                    {m.StaffName}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-1"></div>
                    <div className="col-md-1"></div>
                    <div className="col-md-5">
                        <label className="form-label">From Date</label>
                        <input type="date" className="form-control" onChange={(e) => setFromDate(e.target.value)} />
                    </div>
                    <div className="col-md-5">
                        <label className="form-label">To Date</label>
                        <input type="date" className="form-control" onChange={(e) => setToDate(e.target.value)} />
                    </div>
                    <div className="col-md-1"></div>
                    <div className="col-md-1"></div>
                    <div className="col-10">
                        <label className="form-label">Description</label>
                        <input type="text" className="form-control" placeholder="Enter description" onChange={(e) => setDescription(e.target.value)} />
                    </div>
                    <div className="col-md-1"></div>
                    <div className="col-md-1"></div>
                    <div className="col-10">
                        <button
                            className="btn btn-success"
                            type="submit"
                            disabled={!studentId || !mentorId}
                        >
                            Assign
                        </button>
                    </div>
                </form>

                {/* Back button */}
                <button className="btn btn-secondary mt-3" onClick={() => navigate("/admin/users/students")}>
                    Back to Students
                </button>
            </div>
            <div className="col-10">
                <h5 className="mt-4">Current Assignments</h5>
                <table className="table table-bordered">
                    <thead>
                        <tr>
                            <th>Student</th>
                            <th>Mentor</th>
                            <th>From Date</th>
                            <th>To Date</th>
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stumen.map(a => (
                            <tr key={a.StudentMentorID}>
                                <td>{a.StudentID}</td>
                                <td>{a.StaffID}</td>
                                <td>{a.FromDate || "N/A"}</td>
                                <td>{a.ToDate || "N/A"}</td>
                                <td>{a.Description}</td>
                                <td>
                                    <button className="btn btn-sm btn-danger" onClick={() => deleteAssignment(a.StudentMentorID)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
}

/* ------------------ Roles & Permissions ------------------ */
export function Roles() {
    const [roles] = useState([
        { id: 1, role: "Admin", canManageUsers: true, canViewReports: true },
        { id: 2, role: "Mentor", canManageUsers: false, canViewReports: true },
        { id: 3, role: "Student", canManageUsers: false, canViewReports: false }
    ]);
    const navigate = useNavigate();

    return (
        <div className="managment-container">
            <div className="rightsection" align="center">
                <div className="buttoncontainer" style={{ textAlign: "center" }}>
                    <button className="btn btn-info me-2 pl-5" onClick={() => navigate("/admin/users/mentors")}>Mentors</button>
                    <button className="btn btn-info me-2 pl-5" onClick={() => navigate("/admin/users/students")}>Students</button>
                    <button className="btn btn-info me-2 pl-5" onClick={() => navigate("/admin/users/assign")}>Assign Mentor</button>
                    <button className="btn btn-info" onClick={() => navigate("/admin/users/roles")}>Roles</button>
                </div>
                <h3>Roles & Permissions</h3>
                <table className="table table-bordered table-striped">
                    <thead><tr><th>Role</th><th>Manage Users</th><th>View Reports</th></tr></thead>
                    <tbody>
                        {roles.map(r => (
                            <tr key={r.id}>
                                <td>{r.role}</td>
                                <td><input type="checkbox" checked={r.canManageUsers} readOnly /></td>
                                <td><input type="checkbox" checked={r.canViewReports} readOnly /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}