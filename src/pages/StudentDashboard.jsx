import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import axios from "axios";
import {
  FaBookReader,
  FaPlayCircle,
  FaCalendarAlt,
  FaClipboardList,
} from "react-icons/fa";

export default function StudentDashboard() {
  const [active, setActive] = useState("dashboard");
  const [classes, setClasses] = useState([]);
  const [lectures, setLectures] = useState([]);
  const [notes, setNotes] = useState([]);

  // Fetch all dashboard data
  useEffect(() => {
    fetchClasses();
    fetchLectures();
    fetchNotes();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/classes");
      setClasses(res.data);
    } catch (err) {
      console.log("Error fetching classes", err);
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

  return (
    <div className="flex bg-gray-100 min-h-screen">
      {/* Sidebar */}
      <Sidebar onMenuSelect={setActive} />

      {/* Main Content */}
      <div className="p-6 flex-1 overflow-auto">
        <h1 className="text-4xl font-bold text-blue-700 mb-6">
          Student Dashboard
        </h1>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
            <FaCalendarAlt className="text-blue-600 text-4xl" />
            <div>
              <h3 className="text-xl font-bold">{classes.length}</h3>
              <p className="text-gray-500">Upcoming Classes</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
            <FaPlayCircle className="text-green-600 text-4xl" />
            <div>
              <h3 className="text-xl font-bold">{lectures.length}</h3>
              <p className="text-gray-500">Recorded Lectures</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
            <FaClipboardList className="text-purple-600 text-4xl" />
            <div>
              <h3 className="text-xl font-bold">{notes.length}</h3>
              <p className="text-gray-500">Study Notes</p>
            </div>
          </div>
        </div>

        {/* Section Based on Sidebar Selection */}
        {active === "dashboard" && (
          <DashboardContent classes={classes} lectures={lectures} />
        )}

        {active === "live" && <LiveClassesPage classes={classes} />}

        {active === "lectures" && <LecturesPage lectures={lectures} />}

        {active === "schedule" && <SchedulePage classes={classes} />}

        {active === "logout" && <h1 className="text-2xl font-bold">Logging out...</h1>}
      </div>
    </div>
  );
}

//
// COMPONENTS BELOW
//

function DashboardContent({ classes, lectures }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

      {/* Upcoming Classes */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Upcoming Classes</h2>

        {classes.length === 0 && <p>No upcoming classes.</p>}

        {classes.slice(0, 5).map((cls, i) => (
          <div key={i} className="border-b py-3">
            <p className="font-bold">{cls.subject}</p>
            <p className="text-gray-600">{cls.date}</p>
            <a
              href={cls.link}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              Join Class
            </a>
          </div>
        ))}
      </div>

      {/* Latest Lectures */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Recent Lectures</h2>

        {lectures.length === 0 && <p>No lecture videos uploaded yet.</p>}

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

function LiveClassesPage({ classes }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Live Classes</h2>

      {classes.map((cls, i) => (
        <div key={i} className="bg-white p-4 mb-4 rounded-xl shadow">
          <h3 className="font-bold">{cls.subject}</h3>
          <p>{cls.date}</p>
          <a
            href={cls.link}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline"
          >
            Join Class
          </a>
        </div>
      ))}
    </div>
  );
}

function LecturesPage({ lectures }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Recorded Lectures</h2>

      {lectures.map((lec, i) => (
        <div key={i} className="bg-white p-4 mb-4 rounded-xl shadow">
          <h3 className="font-bold">{lec.title}</h3>
          <video src={lec.videoUrl} controls className="w-full mt-2 rounded-lg"></video>
        </div>
      ))}
    </div>
  );
}

function SchedulePage({ classes }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Schedule</h2>

      {classes.map((cls, i) => (
        <div key={i} className="bg-white p-4 mb-4 rounded-xl shadow">
          <p className="font-bold">{cls.subject}</p>
          <p className="text-gray-600">{cls.date}</p>
        </div>
      ))}
    </div>
  );
}
