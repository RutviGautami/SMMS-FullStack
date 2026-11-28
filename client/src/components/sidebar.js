import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2>SMMS</h2>
      <ul>
        <li><Link to="/admin">Admin Dashboard</Link></li>
        <li><Link to="/mentor">Mentor Dashboard</Link></li>
        <li><Link to="/student">Student Dashboard</Link></li>
        <li><Link to="/users">User Management</Link></li>
        <li><Link to="/sessions">Mentoring Sessions</Link></li>
        <li><Link to="/feedback">Feedback or Remarks</Link></li>
        <li><Link to="/reports">Reports & Analytics</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;