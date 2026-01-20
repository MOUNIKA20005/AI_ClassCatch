import React, { useState } from "react";
import axios from "axios";

export default function UploadLecture() {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    // Generate a temporary preview URL
    if (selectedFile) {
      const previewUrl = URL.createObjectURL(selectedFile);
      setPreview(previewUrl);
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !subject || !file) {
      setMessage("Please fill all fields and select a file.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("subject", subject);
    formData.append("file", file);

    try {
      const token = localStorage.getItem("token"); // JWT token
      const res = await axios.post("/api/lectures", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("Lecture uploaded successfully!");
      setTitle("");
      setSubject("");
      setFile(null);
      setPreview(null);
      console.log(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Error uploading lecture.");
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4 text-blue-700">Upload Lecture</h2>

        <label className="block mb-2">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
        />

        <label className="block mb-2">Subject</label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
        />

        <label className="block mb-2">Lecture File (MP4)</label>
        <input
          type="file"
          accept="video/mp4"
          onChange={handleFileChange}
          className="w-full mb-4"
        />

        {/* Video Preview */}
        {preview && (
          <div className="mb-4">
            <p className="mb-2">Preview:</p>
            <video controls className="w-full rounded">
              <source src={preview} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Upload
        </button>

        {message && <p className="mt-4 text-center">{message}</p>}
      </form>
    </div>
  );
}
