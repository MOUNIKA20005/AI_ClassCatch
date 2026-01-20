// frontend/src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Common Pages
import Landing from "./components/Landing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";

// Auth Pages
import Login from "./components/Login";
import Register from "./components/Register";

// Dashboards
import AdminDashboard from "./pages/AdminDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";

// Absence Request
import RequestAccess from "./components/RequestAccess";

// Lecture Pages
import RecordedLectures from "./components/RecordedLectures";
import UploadLecture from "./components/UploadLecture";

function App() {
  return (
    <Router>
      {/* Navbar visible on all pages */}
      <Navbar />

      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboards */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/dashboard" element={<StudentDashboard />} />

        {/* Student Features */}
        <Route path="/request-access" element={<RequestAccess />} />
        <Route path="/lectures" element={<RecordedLectures />} />

        {/* Teacher Features */}
        <Route path="/upload-lecture" element={<UploadLecture />} />
      </Routes>
    </Router>
  );
}

export default App;
