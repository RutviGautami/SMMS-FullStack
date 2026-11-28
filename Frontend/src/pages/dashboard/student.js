import { useParams } from "react-router-dom";
import getstudents from "../../data/student.data";
import getStaff from "../../data/mentor.data";
import getAssigned from "../../data/stuMen.data";  
import getSessions from "../../data/session.data";
import { useEffect, useState } from "react";
import "./dash.css";

export function StudentDashboard() {
      const [mentors, setMentors] = useState([]);

        useEffect(() => {
        getStaff().then(data => {
            setMentors(data);
        });
        }, []);

      const [students, setStudents] = useState([]);

        useEffect(() => {
        getstudents().then(data => {
            setStudents(data);
        });
        }, []);

      const [Stumen, setStumen] = useState([]);

        useEffect(() => {
        getAssigned().then(data => {
            setStumen(data);
        });
        }, []);

      const [sessions, setSessions] = useState([]);

        useEffect(() => {
        getSessions().then(data => {
            setSessions(data);
        });
        }, []);


  const { id } = useParams();

    // Find the student
  const student = students.find(s => s.StudentID === Number(id));

  // Find the student-mentor relationship (just one, so use .find not .filter)
  const studentMentor = Stumen.find(sm => sm.StudentID === Number(id));

  // Find the mentor using that StaffID
  const mentor = mentors.find(m => m.StaffID === studentMentor?.StaffID);

  // Meeting history stays the same
  const studentMentorIds = studentMentor ? [studentMentor.StudentMentorID] : [];
  const history = sessions.filter(s => studentMentorIds.includes(s.StudentMentorID));

  // const student = students.find(s => s.StudentID === Number(id));
  // const studentMentor = Stumen.find(sm => sm.StudentID === Number(id)?.StaffID);
  // const mentor = mentors.find(m => m.StaffID === studentMentor?.StaffID);
  // const studentMentorIds = studentMentor.map(sm => sm.StudentMentorID);
  // const history = sessions.filter(s => studentMentorIds.includes(s.StudentMentorID));

  return (
    <>
      <div className="dashboard-container">
        <div className="left-section">
          <h1 className="mb-1">Student Dashboard</h1>
          <h1 className="mb-5">Hi, {student?.StudentName}</h1>
          <div className="image-container">
            <img
              src="https://img.freepik.com/premium-photo/happy-mood-teenager-came-back-university_1074212-4053.jpg"
              alt="Student Dashboard"
            />
          </div>
        </div>
        <div className="right-section">
          <div className="welcome-text">
            <p>Role: Student</p>
            <p>Email: {student?.EmailAddress}</p>
            <p>Phone: {student?.MobileNo}</p>
          </div>
        </div>
      </div>

      <div className="container mt-4">
        <div className="card p-3 mb-5" style={{width:"90%"}}>
          <h3>Mentor Info</h3>
          {mentor ? (
            <>
              <p><strong>Name:</strong> {mentor.StaffName}</p>
              <p><strong>Email:</strong> {mentor.EmailAddress}</p>
              <p><strong>Office:</strong> {mentor.Office || "N/A"}</p>
              <p><strong>Phone:</strong> {mentor.MobileNo}</p>
            </>
          ) : (
            <p>No mentor assigned</p>
          )}
        </div>

        <div className="container p-3" align="left">
          <h4>Meeting History</h4>
          <table className="table table-bordered">
            <thead>
              <tr><th>Date</th><th>Topics</th><th>Action Points</th></tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr><td colSpan="3">No sessions yet</td></tr>
              ) : (
                history.map(h => (
                  <tr key={h.StudentMentoringID}>
                    <td>{new Date(h.DateOfMentoring).toLocaleDateString()}</td>
                    <td>{h.IssuesDiscussed}</td>
                    <td>{h.MentoringMeetingAgenda}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}