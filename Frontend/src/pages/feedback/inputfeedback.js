import { useState } from "react";
import "./feedback.css";

export function InputFeedback({role}) {
  const [newFeedback, setNewFeedback] = useState({
    StudentMentorID: "",
    DateOfMentoring: "",
    studentOpinion: "",
    parentOpinion: "",
    staffOpinion: "",
    stressLevel: "",
  });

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
          {role === "mentor" && (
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
          </div>)}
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

      </div>
    </div>
  );
}