// src/pages/Dashboard.jsx
import { useNavigate } from "react-router-dom";
import getstudents from "../../data/student.data";
import getStaff from "../../data/mentor.data";
import getAssigned from "../../data/stuMen.data";
import { useEffect, useState } from "react";
import "./dash.css";

export function AdminDashboard() {
    const [mentors, setMentors] = useState([]);
    const [students, setStudents] = useState([]);
    const [Stumen, setStumen] = useState([]);

    useEffect(() => {
        getStaff().then(data => {
            setMentors(data);
        });
    }, []);

    useEffect(() => {
        getstudents().then(data => {
            setStudents(data);
        });
    }, []);

    useEffect(() => {
        getAssigned().then(data => {
            setStumen(data);
        });
    }, []);


    const navigate = useNavigate();
    return (
        <>
            <div className="dashboard-container">
                <div className="left-section">
                    <h1 className="mb-1">Admin Dashboard</h1>
                    <h1 className="mb-5">Hi, Rutvi</h1>
                    <div className="image-container">
                        <img src="https://static1.bigstockphoto.com/9/1/2/large1500/219287383.jpg" alt="Admin Dashboard" />
                    </div>
                </div>
                <div className="right-section">
                    <div className="welcome-text">
                        <p>Role: Admin</p>
                        <p>Email: rutvi@gmail.com</p>
                        <p>Phone: 9876543210</p>
                    </div>
                </div>
            </div>


            <div className="container mt-4">
                <div className="row g-3">
                    <div className="col-md">
                        <div class="card">
                            <div class="card-body">
                                <h5 class="card-title">Total Mentors</h5>
                                <p class="card-text">{mentors.length}</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md">
                        <div class="card">
                            <div class="card-body">
                                <h5 class="card-title">Total Students</h5>
                                <p class="card-text">{students.length}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mentors list */}
                <div className="container p-3 mt-4">
                    <h5>Mentors List</h5>
                    <table className="table table-bordered">
                        <thead>
                            <tr><th>Name</th><th>Mobile No</th><th>Email</th><th>Assigned Students</th><th>Actions</th></tr>
                        </thead>
                        <tbody>
                            {mentors.map(m => {
                                const assignedCount = Stumen.filter(s => s.StaffID === m.StaffID).length;
                                return (
                                    <tr key={m.StaffID}>
                                        <td>{m.StaffName}</td>
                                        <td>{m.MobileNo}</td>
                                        <td>{m.EmailAddress}</td>
                                        <td>{assignedCount}</td>
                                        <td>
                                            <button
                                                className="btn btn-sm btn-info"
                                                onClick={() => navigate(`/admin/dashboard/mentor/${m.StaffID}`)}
                                            >
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Students list */}
                <div className="container p-3 mt-4">
                    <h5>Students List</h5>
                    <table className="table table-bordered">
                        <thead>
                            <tr><th>Name</th><th>Enrollment</th><th>Mobile No</th><th>Email Address</th><th>Mentor</th><th>Actions</th></tr>
                        </thead>
                        <tbody>
                            {students.map(s => {
                                const mentor = mentors.find(m => m.StaffID === (Stumen.find(sm => sm.StudentID === s.StudentID)?.StaffID));
                                return (
                                    <tr key={s.StudentID}>
                                        <td>{s.StudentName}</td>
                                        <td>{s.EnrollmentNo}</td>
                                        <td>{s.MobileNo}</td>
                                        <td>{s.EmailAddress}</td>
                                        <td>{mentor ? mentor.StaffName : "Not Assigned"}</td>
                                        <td>
                                            <button
                                                className="btn btn-sm btn-info"
                                                onClick={() => navigate(`/admin/dashboard/student/${s.StudentID}`)}
                                            >
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}