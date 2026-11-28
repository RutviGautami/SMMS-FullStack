// src/pages/sessions/sessiondetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import getSessions from "../../data/session.data";
import getStaff from "../../data/mentor.data";
import getStudents from "../../data/student.data";
import "./details.css";

export function SessionDetails({ role }) {
    const [mentors, setMentors] = useState([]);
    const [students, setStudents] = useState([]);
    const [sessions, setSessions] = useState([]);

    const navigate = useNavigate();
    const { id, sessionId } = useParams(); // id = student/mentor id, sessionId = session

    useEffect(() => {
        getStaff().then(setMentors);
        getStudents().then(setStudents);
        getSessions().then(setSessions);
    }, []);

    const session = sessions.find(s => s.StudentMentoringID === Number(sessionId));

    if (!session) return <div className="container mt-4"><p>No session found.</p></div>;

    const student = students.find(stu => stu.StudentID === session.StudentID);
    const mentor = mentors.find(m => m.StaffID === session.MentorId);

    return (
        <div className="sessioncontainer">
            <div className="container">
                <div className="card p-4 shadow-sm" style={{ backgroundColor: "#9385ff", width: "100%" }}>
                    <h2 className="mb-4">Mentoring Session {sessionId} Details</h2>

                    <table className="table table-bordered table-striped">
                        <tbody>
                            <tr><th>Student Mentoring ID</th><td>{session.StudentMentoringID}</td></tr>
                            <tr><th>Student Mentor ID</th><td>{session.StudentMentorID}</td></tr>
                            <tr><th>Mentor</th><td>{mentor?.StaffName || "N/A"}</td></tr>
                            <tr><th>Student</th><td>{student?.StudentName || "N/A"}</td></tr>
                            <tr><th>Date of Mentoring</th><td>{new Date(session.DateOfMentoring).toLocaleDateString()}</td></tr>
                            <tr><th>Scheduled Meeting Date</th><td>{new Date(session.ScheduledMeetingDate).toLocaleDateString()}</td></tr>
                            <tr><th>Next Mentoring Date</th><td>{new Date(session.NextMentoringDate).toLocaleDateString()}</td></tr>
                            <tr><th>Issues Discussed</th><td>{session.IssuesDiscussed}</td></tr>
                            <tr><th>Meeting Agenda</th><td>{session.MentoringMeetingAgenda}</td></tr>
                            <tr><th>Attendance Status</th><td>{session.AttendanceStatus}</td></tr>
                            <tr><th>Absent Remarks</th><td>{session.AbsentRemarks || "N/A"}</td></tr>
                            <tr><th>Parent Present</th><td>{session.IsParentPresent ? "Yes" : "No"}</td></tr>
                            <tr><th>Parent Name</th><td>{session.ParentName || "N/A"}</td></tr>
                            <tr><th>Parent Mobile No</th><td>{session.ParentMobileNo || "N/A"}</td></tr>
                            <tr><th>Student's Opinion</th><td>{session.StudentsOpinion}</td></tr>
                            <tr><th>Parent's Opinion</th><td>{session.ParentsOpinion || "N/A"}</td></tr>
                            <tr><th>Staff's Opinion</th><td>{session.StaffOpinion}</td></tr>
                            <tr><th>Stress Level</th><td>{session.StressLevel}</td></tr>
                            <tr><th>Learner Type</th><td>{session.LearnerType}</td></tr>
                            <tr><th>Mentoring Document</th>
                                <td>
                                    {session.MentoringDocument
                                        ? <a href={session.MentoringDocument} target="_blank" rel="noopener noreferrer">View Document</a>
                                        : "N/A"}
                                </td>
                            </tr>
                            <tr><th>Description</th><td>{session.Description}</td></tr>
                        </tbody>
                    </table>

                    <button
                        className="btn btn-secondary mt-3"
                        style={{ backgroundColor: "#a25eab" }}
                        onClick={() => {
                            if(role === "admin") {
                                navigate(`/admin/sessions`);
                            } else {    
                            navigate(`/${role}/${id}/sessions`)}} 
                            }// include the ID!
                    >
                        Back to sessions list
                    </button>
                </div>
            </div>
        </div>
    );
}