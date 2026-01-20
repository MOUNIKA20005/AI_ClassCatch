import { useEffect, useState } from "react";
import axios from "axios";

export default function RecordedLectures() {
  const [lectures, setLectures] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/lectures")
      .then((res) => setLectures(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Recorded Lectures</h2>

      {lectures.length === 0 && <p>No lectures available</p>}

      {lectures.map((lec, i) => (
        <div key={i} className="bg-white p-4 mb-4 rounded-xl shadow">
          <h3 className="font-bold">{lec.title}</h3>
          <video
            src={lec.videoUrl}
            controls
            className="w-full mt-2 rounded"
          />
        </div>
      ))}
    </div>
  );
}
