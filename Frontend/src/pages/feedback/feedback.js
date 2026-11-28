import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import getSessions from "../../data/session.data";
import getstudents from "../../data/student.data";
import getAssigned from "../../data/stuMen.data";
import getStaff from "../../data/mentor.data";
import "./feedback.css";

export function FeedbackList({ role }) {
  const navigate = useNavigate();

  const [mentors, setMentors] = useState([]);
  const [students, setStudents] = useState([]);
  const [stumen, setStumen] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);

  const [newFeedback, setNewFeedback] = useState({
    StudentMentorID: "",
    DateOfMentoring: "",
    studentOpinion: "",
    parentOpinion: "",
    staffOpinion: "",
    stressLevel: "",
  });

  useEffect(() => {
    getStaff().then(setMentors);
    getstudents().then(setStudents);
    getAssigned().then(setStumen);
    getSessions().then(setSessions);

    // Load all existing feedbacks
    fetch("http://localhost:5000/studentMentorings")
      .then((res) => res.json())
      .then((data) => {
        if (!data.error) setFeedbacks(data.data);
      });
  }, []);

  const handleChange = (e) =>
    setNewFeedback({ ...newFeedback, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newFeedback.StudentMentorID || !newFeedback.DateOfMentoring) return;

    const res = await fetch("http://localhost:5000/studentMentorings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        StudentMentorID: newFeedback.StudentMentorID,
        DateOfMentoring: newFeedback.DateOfMentoring,
        StudentsOpinion: newFeedback.studentOpinion,
        ParentsOpinion: newFeedback.parentOpinion,
        StaffOpinion: newFeedback.staffOpinion,
        StressLevel: newFeedback.stressLevel,
      }),
    });

    const result = await res.json();

    if (!result.error) {

      fetch("http://localhost:5000/studentMentorings")
        .then((res) => res.json())
        .then((data) => {
          setSessions(data.data);
        });

      // Merge feedback into sessions dynamically
      setSessions((prev) =>
        prev.map((s) =>
          s.StudentMentoringID === newFeedback.StudentMentorID
            ? {
                ...s,
                StudentsOpinion: newFeedback.studentOpinion,
                ParentsOpinion: newFeedback.parentOpinion,
                StaffOpinion: newFeedback.staffOpinion,
                StressLevel: newFeedback.stressLevel,
              }
            : s
        )
      );

      setNewFeedback({
        StudentMentorID: "",
        DateOfMentoring: "",
        studentOpinion: "",
        parentOpinion: "",
        staffOpinion: "",
        stressLevel: "",
      });
      alert("Feedback saved!");
    } else {
      alert("Error saving feedback: " + result.message);
    }
  };

  return (
    <div className="feedback-container">
      <div className="centersection container">
        <h3>Sessions Feedback</h3>

        {/* Feedback Form */}
        <form className="feedback-form mb-4" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Student Mentor ID</label>
            <input
              type="text"
              name="StudentMentorID"
              value={newFeedback.StudentMentorID}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter Student Mentor ID"
              required
            />
          </div>
          <div className="form-group">
            <label>Date of Mentoring</label>
            <input
              type="date"
              name="DateOfMentoring"
              value={newFeedback.DateOfMentoring}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="form-group">
            <label>Student Feedback</label>
            <input
              type="text"
              name="studentOpinion"
              value={newFeedback.studentOpinion}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter Student Feedback"
            />
          </div>
          <div className="form-group">
            <label>Parent Feedback</label>
            <input
              type="text"
              name="parentOpinion"
              value={newFeedback.parentOpinion}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter Parent Feedback"
            />
          </div>
          <div className="form-group">
            <label>Mentor Feedback</label>
            <input
              type="text"
              name="staffOpinion"
              value={newFeedback.staffOpinion}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter Mentor Feedback"
            />
          </div>
          <div className="form-group">
            <label>Stress Level</label>
            <input
              type="text"
              name="stressLevel"
              value={newFeedback.stressLevel}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter Stress Level"
            />
          </div>
          <button type="submit" className="btn btn-success mt-2">
            Save Feedback
          </button>
        </form>

        {/* Sessions Table */}
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Mentoring ID</th>
              <th>Student</th>
              <th>Mentor</th>
              <th>Student Feedback</th>
              <th>Parent Feedback</th>
              <th>Mentor Feedback</th>
              <th>Stress Level</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((s) => (
              <tr key={s.StudentMentoringID}>
                <td>{s.StudentMentoringID}</td>
                <td>
                  {
                    students.find(
                      (stu) =>
                        stu.StudentID ===
                        stumen.find(
                          (sm) => sm.StudentMentorID === s.StudentMentorID
                        )?.StudentID
                    )?.StudentName
                  }
                </td>
                <td>
                  {
                    mentors.find(
                      (men) =>
                        men.StaffID ===
                        stumen.find(
                          (sm) => sm.StudentMentorID === s.StudentMentorID
                        )?.StaffID
                    )?.StaffName
                  }
                </td>
                <td>{s.StudentsOpinion || "Null"}</td>
                <td>{s.ParentsOpinion || "Null"}</td>
                <td>{s.StaffOpinion || "Null"}</td>
                <td>{s.StressLevel || "Null"}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() =>
                      navigate(`/${role}/session/${s.StudentMentoringID}`)
                    }
                  >
                    View Session Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          className="btn btn-success"
          onClick={() => navigate(`/${role}/sessions`)}
        >
          Add Feedback/Edit Feedback
        </button>
      </div>
    </div>
  );
}