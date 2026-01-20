import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import axios from "axios";
import {
  FaChalkboardTeacher,
  FaPlusCircle,
  FaBook,
  FaVideo,
  FaUsers,
} from "react-icons/fa";

export default function TeacherDashboard() {
  const [active, setActive] = useState("dashboard");

  const [classes, setClasses] = useState([]);
  const [lectures, setLectures] = useState([]);
  const [notes, setNotes] = useState([]);
  const [students, setStudents] = useState([]);

  // Fetch all teacher related data
  useEffect(() => {
    fetchClasses();
    fetchLectures();
    fetchNotes();
    fetchStudents();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/classes");
      setClasses(res.data);
    } catch (err) {
      console.log("Error fetching teacher classes", err);
    }
  };

  const fetchLectures = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/lectures");
      setLectures(res.data);
    } catch (err) {
      console.log("Error fetching lectures", err);
    }
  };

  const fetchNotes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notes");
      setNotes(res.data);
    } catch (err) {
      console.log("Error fetching notes", err);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/students");
      setStudents(res.data);
    } catch (err) {
      console.log("Error fetching students", err);
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      {/* Sidebar */}
      <Sidebar onMenuSelect={setActive} />

      {/* Main Content */}
      <div className="p-6 flex-1 overflow-auto">
        <h1 className="text-4xl font-bold text-blue-700 mb-6">
          Teacher Dashboard
        </h1>

        {/* Teacher Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <StatCard
            title="Total Classes"
            count={classes.length}
            icon={<FaChalkboardTeacher className="text-blue-600 text-4xl" />}
          />

          <StatCard
            title="Lectures Uploaded"
            count={lectures.length}
            icon={<FaVideo className="text-green-600 text-4xl" />}
          />

          <StatCard
            title="Notes Uploaded"
            count={notes.length}
            icon={<FaBook className="text-purple-600 text-4xl" />}
          />

          <StatCard
            title="Students"
            count={students.length}
            icon={<FaUsers className="text-orange-600 text-4xl" />}
          />
        </div>

        {/* MAIN CONTENT AREA */}
        {active === "dashboard" && (
          <DashboardContent classes={classes} lectures={lectures} />
        )}

        {active === "classes" && <ManageClasses classes={classes} />}

        {active === "uploadLecture" && <UploadLecture />}

        {active === "uploadNotes" && <UploadNotes />}

        {active === "students" && <StudentsPage students={students} />}

        {active === "logout" && <h1>Logging out…</h1>}
      </div>
    </div>
  );
}

// COMPONENT: Stats Card
function StatCard({ title, count, icon }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
      {icon}
      <div>
        <h3 className="text-xl font-bold">{count}</h3>
        <p className="text-gray-500">{title}</p>
      </div>
    </div>
  );
}

// COMPONENT: Dashboard Overview
function DashboardContent({ classes, lectures }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Upcoming Classes */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Upcoming Classes</h2>

        {classes.slice(0, 5).map((cls, i) => (
          <div key={i} className="border-b py-3">
            <p className="font-bold">{cls.subject}</p>
            <p className="text-gray-600">{cls.date}</p>
          </div>
        ))}
      </div>

      {/* Latest Lectures */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Recent Lectures</h2>

        {lectures.slice(0, 5).map((lec, i) => (
          <div key={i} className="border-b py-3">
            <p className="font-bold">{lec.title}</p>
            <video src={lec.videoUrl} controls className="w-full mt-2 rounded-lg"></video>
          </div>
        ))}
      </div>
    </div>
  );
}

// COMPONENT: Manage Classes
function ManageClasses({ classes }) {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Manage Classes</h2>

      {classes.map((cls, i) => (
        <div key={i} className="bg-white p-4 rounded-xl shadow mb-4">
          <p className="font-bold">{cls.subject}</p>
          <p className="text-gray-600">{cls.date}</p>
        </div>
      ))}
    </div>
  );
}

// COMPONENT: Upload Lecture
function UploadLecture() {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-3xl font-bold mb-4">Upload Lecture</h2>

      <input
        type="text"
        placeholder="Lecture Title"
        className="w-full p-3 border rounded mb-4"
      />

      <input
        type="file"
        className="w-full p-3 border rounded mb-4"
      />

      <button className="bg-blue-600 text-white py-2 px-6 rounded-lg">
        Upload
      </button>
    </div>
  );
}

// COMPONENT: Upload Notes
function UploadNotes() {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-3xl font-bold mb-4">Upload Notes</h2>

      <input
        type="text"
        placeholder="Notes Title"
        className="w-full p-3 border rounded mb-4"
      />

      <input
        type="file"
        className="w-full p-3 border rounded mb-4"
      />

      <button className="bg-purple-600 text-white py-2 px-6 rounded-lg">
        Upload
      </button>
    </div>
  );
}

// COMPONENT: View Students
function StudentsPage({ students }) {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Students</h2>

      {students.map((stu, i) => (
        <div key={i} className="bg-white p-4 rounded-xl shadow mb-4">
          <p className="font-bold">{stu.name}</p>
          <p className="text-gray-600">{stu.email}</p>
        </div>
      ))}
    </div>
  );
}
