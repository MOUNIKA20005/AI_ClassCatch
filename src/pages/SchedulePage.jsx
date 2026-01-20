import React, { useEffect, useState } from "react";
import API from "../api";

const Schedule = () => {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    API.get("/classes").then(res => setClasses(res.data));
  }, []);

  return (
    <div>
      <h2>🗓 Class Schedule</h2>
      {classes.map(c => (
        <div key={c._id} className="card">
          <p>{c.subject}</p>
          <p>{new Date(c.date).toLocaleString()}</p>
          <p>Status: {c.status}</p>
        </div>
      ))}
    </div>
  );
};

export default Schedule;
