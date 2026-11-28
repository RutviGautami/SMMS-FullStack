import React from "react";

const DashboardCard = ({ title, value }) => {
  return (
    <div className="card" style={{border:"3px solid black",padding : "10px",borderRadius : "10px",backgroundColor:"palevioletred"}}>
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
};

export default DashboardCard;