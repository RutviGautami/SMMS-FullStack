// src/pages/Dashboard.jsx
import { useParams } from "react-router-dom";
import "./dash.css";

import getstudents from "../../data/student.data";
import getStaff from "../../data/mentor.data";
import getAssigned from "../../data/stuMen.data";
import getSessions from "../../data/session.data";
import { useEffect, useState } from "react";

export function MentorDashboard() {
    const [mentors, setMentors] = useState([]);
    const [sessions, setSessions] = useState([]);
    const [students, setStudents] = useState([]);
    const [Stumen, setStumen] = useState([]);

    useEffect(() => {
        getStaff().then(data => {
            setMentors(data);
        });
    }, []);

    useEffect(() => {
        getSessions().then(data => {
            setSessions(data);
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


    const { id } = useParams();              // get student id from URL
    const studentMentor = Stumen.filter(sm => sm.StaffID === Number(id));
    const studentMentorIds = studentMentor.map(sm => sm.StudentMentorID);
    const history = sessions.filter(se => studentMentorIds.includes(se.StudentMentorID));
    return (
        <>
            <div className="dashboard-container">
                <div className="left-section">
                    <h1 className="mb-1">Mentor Dashboard</h1>
                    <h1 className="mb-5">Hi, {mentors.find(m => m.StaffID === Number(id))?.StaffName}</h1>
                    <div className="image-container">
                        <img src="https://tse2.mm.bing.net/th/id/OIP.9RtdQsNb-cJ4ni3HINkSogHaEg?cb=defcachec2&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Admin Dashboard" />
                    </div>
                </div>
                <div className="right-section">
                    <div className="welcome-text">
                        <p>Role: Mentor</p>
                        <p>Email: {mentors.find(m => m.StaffID === Number(id))?.EmailAddress}</p>
                        <p>Phone: {mentors.find(m => m.StaffID === Number(id))?.MobileNo}</p>
                        <p>Mentees: {studentMentor.length}</p>
                    </div>
                </div>
            </div>

            <div className="container mt-4">
                <div className="container p-3 mb-4">
                    <h5>Mentee List</h5>
                    <ul className="list-group">
                        {studentMentor.map(s =>
                            <li key={s.StaffId} className="list-group-item">
                                {students.find(stu => stu.StudentID === s.StudentID)?.StudentName}
                            </li>
                        )}
                    </ul>
                </div>


                <div className="container p-3">
                    <h5>Sessions</h5>
                    <table className="table table-bordered">
                        <thead><tr><th>StudentMentorID</th><th>Student/Students</th><th>Date</th><th>Topics</th><th>Attendance Status</th></tr></thead>
                        <tbody>
                            {history.length === 0 ? (
                                <tr><td colSpan="5">No sessions yet</td></tr>
                            ) : (
                                history.map(se => {
                                    const stuId = Stumen.find(sm => sm.StudentMentorID === se.StudentMentorID)?.StudentID;
                                    const stu = students.find(stu => stu.StudentID === stuId);
                                    return (
                                        <tr key={se.StudentMentoringID}>
                                            <td>{se.StudentMentorID}</td>
                                        <td>{stu?.StudentName}</td>
                                        <td>{new Date(se.DateOfMentoring).toLocaleDateString()}</td>
                                        <td>{se.MentoringMeetingAgenda}</td>
                                        <td>{se.AttendanceStatus}</td>
                                    </tr>
                                );
                            }))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}