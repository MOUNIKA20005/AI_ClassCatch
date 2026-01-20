import { useEffect, useState } from "react";
import axios from "axios";

export default function LiveClasses() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/live-classes")
      .then(res => setClasses(res.data));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Live Classes</h2>

      {classes.map((cls, i) => (
        <div key={i} className="bg-white p-4 rounded shadow mb-3">
          <h3 className="font-semibold">{cls.subject}</h3>
          <p>{cls.time}</p>
          <a href={cls.meetLink} target="_blank" rel="noreferrer">
            <button className="bg-blue-600 text-white px-4 py-2 mt-2 rounded">
              Join Class
            </button>
          </a>
        </div>
      ))}
    </div>
  );
}
