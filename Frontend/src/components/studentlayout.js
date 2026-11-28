import React from "react";
import { Outlet, Link } from "react-router-dom";
import "./layout.css";
export default function StudentLayout() {
  const userid = localStorage.getItem("id");
  return (
    <div className="outlook-container">
        <div className="header">
            <h2 className="logo"><Link to="/">SMMS</Link></h2>
            <ul className="right-aside">
                <a><Link to={`/student/${Number(userid)}`}>Dashboard</Link></a>
                <a><Link to={`/student/${Number(userid)}/feedback`}>Feedback or Remarks</Link></a>
            </ul>
        </div>
        <main className="outlook-main">
            {/* This is the built-in part that changes */}
            <Outlet />
        </main>
    </div>
  );
}