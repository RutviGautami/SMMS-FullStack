import React from "react";
import { Outlet, Link } from "react-router-dom";
import "./layout.css";
export default function AdminLayout() {
  return (
    <div className="outlook-container">
        <div className="header">
            <h2 className="logo"><Link to="/">SMMS</Link></h2>
            <ul className="right-aside">
                <a><Link to="/admin">Admin Dashboard</Link></a>
                <a><Link to="/admin/users/mentors">User Management</Link></a>
                <a><Link to="/admin/sessions">Mentoring Sessions</Link></a>
                <a><Link to="/admin/feedback">Feedback or Remarks</Link></a>
                <a><Link to="/admin/reports">Reports & Analytics</Link></a>
            </ul>
        </div>
        <main className="outlook-main">
            {/* This is the built-in part that changes */}
            <Outlet />
        </main>
    </div>
  );
}