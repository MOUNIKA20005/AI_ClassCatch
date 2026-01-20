import React, { useEffect, useState } from "react";
import API from "../api";

const LiveClasses = () => {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    API.get("/classes").then(res => {
      setClasses(res.data.filter(c => c.status !== "completed"));
    });
  }, []);

  return (
    <div>
      <h2>🔴 Live / Upcoming Classes</h2>
      {classes.map(c => (
        <div key={c._id} className="card">
          <p>{c.subject}</p>
          <p>{new Date(c.date).toLocaleString()}</p>
          {c.link && <a href={c.link} target="_blank">Join</a>}
        </div>
      ))}
    </div>
  );
};

export default LiveClasses;
