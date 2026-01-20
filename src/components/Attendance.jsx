import axios from "axios";
import { useState } from "react";

export default function Attendance() {
  const [reason, setReason] = useState("");

  const markAttendance = () => {
    axios.post("http://localhost:5000/api/attendance/mark")
      .then(() => alert("Attendance marked"));
  };

  const submitAbsence = () => {
    axios.post("http://localhost:5000/api/attendance/absence", { reason })
      .then(() => alert("Absence request sent"));
  };

  return (
    <div>
      <button onClick={markAttendance} className="bg-green-600 text-white px-4 py-2 rounded">
        Mark Attendance
      </button>

      <div className="mt-4">
        <textarea
          placeholder="Reason for absence"
          value={reason}
          onChange={e => setReason(e.target.value)}
          className="border p-2 w-full"
        />
        <button onClick={submitAbsence} className="bg-red-600 text-white px-4 py-2 mt-2 rounded">
          Submit Absence
        </button>
      </div>
    </div>
  );
}
