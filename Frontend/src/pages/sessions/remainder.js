import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./sessions.css";

export function Reminders({ role }) {
  const navigate = useNavigate();
  const [reminders, setReminders] = useState([]);
  const [form, setForm] = useState({ date: "", note: "" });

  // Load reminders from backend
  useEffect(() => {
    fetch("http://localhost:5000/reminders")
      .then(res => res.json())
      .then(result => {
        if (!result.error) setReminders(result.data);
      })
      .catch(err => console.error("Failed to fetch reminders:", err));
  }, []);

  // Add new reminder
  async function addReminder() {
    if (!form.date || !form.note) return;

    try {
      const res = await fetch("http://localhost:5000/reminders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ReminderDate: form.date,
          Note: form.note
        })
      });

      const result = await res.json();
      if (!result.error) {
        fetch("http://localhost:5000/reminders")
          .then(res => res.json())
          .then(result => {
            if (!result.error) setReminders(result.data);
          });
        setForm({ date: "", note: "" });
      } else {
        alert(result.message || "Failed to add reminder");
      }
    } catch (err) {
      console.error("Error adding reminder:", err);
    }
  }

  // Delete reminder
  async function deleteReminder(id) {
    try {
      await fetch(`http://localhost:5000/reminders/${id}`, { method: "DELETE" });
      setReminders(reminders.filter(r => r.ReminderID !== id));
    } catch (err) {
      console.error("Failed to delete reminder:", err);
    }
  }

  return (
    <div className="session-container py-4" style={{ marginTop: "60px" }}>
      <div className="leftsection" align="center">
        <h3>Reminders</h3>

        <div className="mb-3">
          <input
            type="date"
            className="form-control mb-2"
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
          />

          <input
            type="text"
            className="form-control mb-2"
            placeholder="Reminder note"
            value={form.note}
            onChange={e => setForm({ ...form, note: e.target.value })}
          />

          <button className="btn btn-primary" onClick={addReminder}>
            Add Reminder
          </button>
        </div>

        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Date</th>
              <th>Note</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {reminders.map(r => (
              <tr key={r.ReminderID}>
                <td>{r.ReminderDate}</td>
                <td>{r.Note}</td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteReminder(r.ReminderID)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          className="btn btn-secondary mt-3"
          onClick={() => navigate("/" + role + "/sessions")}
        >
          Back sessions
        </button>
      </div>
    </div>
  );
}