import React, { use } from "react";
import { useNavigate,useParams } from "react-router-dom";
import getSessions from "../../data/session.data";
import getStaff from "../../data/mentor.data";
import getStudents from "../../data/student.data";
import getAssigned from "../../data/stuMen.data";
import { useEffect, useState } from "react";
import "./reports.css"

export function Reports({ role }) {
  const [mentors, setMentors] = useState([]);
  const [students, setStudents] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [Stumen, setStumen] = useState([]);
  const id = useParams().id;


  useEffect(() => {
    getStaff().then(data => {
      setMentors(data);
    });
  }, []);

  useEffect(() => {
    getStudents().then(data => {
      setStudents(data);
    });
  }, []);

  useEffect(() => {
    getSessions().then(data => {
      setSessions(data);
    });
  }, []);

  useEffect(() => {
    getAssigned().then(data => {
      setStumen(data);
    });
  }, []);


  const navigate = useNavigate();

  const formatDate = (date) => date ? new Date(date).toLocaleDateString() : "N/A";

  return (
    <div className="reports-container">
      <div className="container pb-5" style={{ width: "100%" }}>
        <div className="card p-4 shadow-sm" style={{ width: "100%" }}>
          <h2 className="mb-4">Mentoring Reports</h2>
          <div className="table-responsive" style={{ width: "100%" }}>
            <table className="table table-striped table-bordered" style={{ width: "100%" }}>
              <thead className="table-dark">
                <tr>
                  <th>Session ID</th>
                  <th>Student</th>
                  <th>Mentor</th>
                  <th>Date of Mentoring</th>
                  <th>Next Mentoring Date</th>
                  <th>Attendance</th>
                  <th>Stress Level</th>
                  <th>Learner Type</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sessions.map((session) => {
                  const student = students.find(stu => stu.StudentID === Stumen.find(sm => sm.StudentMentorID === session.StudentMentorID)?.StudentID);
                  const mentor = mentors.find(m => m.StaffID === Stumen.find(sm => sm.StudentMentorID === session.StudentMentorID)?.StaffID);

                  return (
                    <tr key={session.StudentMentoringID}>
                      <td>{session.StudentMentoringID}</td>
                      <td>{student?.StudentName || "N/A"}</td>
                      <td>{mentor?.StaffName || "N/A"}</td>
                      <td>{formatDate(session.DateOfMentoring)}</td>
                      <td>{formatDate(session.NextMentoringDate)}</td>
                      <td>{session.AttendanceStatus || "N/A"}</td>
                      <td>{session.StressLevel || "N/A"}</td>
                      <td>{session.LearnerType || "N/A"}</td>
                      <td>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => {
                                            if(role === "admin") {
                                                navigate(`/admin/session/${session.StudentMentoringID}`);
                                            } else {
                                                navigate(`/${role}/${id}/session/${session.StudentMentoringID}`);
                                            }
                                        }}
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
      </div>
    </div>
  );
}