import React, { useState } from 'react';

const AbsenceRequestForm = () => {
  const [date, setDate] = useState('');
  const [reason, setReason] = useState('');
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token"); // ✅ get token from login
    if (!token) {
      alert("No token found. Please login again.");
      return;
    }

    const formData = new FormData();
    formData.append('date', date);
    formData.append('reason', reason);
    if (file) formData.append('file', file);

    try {
      const response = await fetch('http://localhost:5000/api/absence/request', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`, // ✅ send token
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message || 'Request submitted!');
        setDate('');
        setReason('');
        setFile(null);
      } else {
        alert(data.message || 'Submission failed!');
      }
    } catch (err) {
      alert('An error occurred!');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Request Missed Class Access</h2>
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded p-2"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Reason</label>
          <input
            type="text"
            placeholder="Enter reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full border rounded p-2"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Medical/Supporting Document (optional)</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.png,.jpg"
            onChange={(e) => setFile(e.target.files[0])}  // ✅ fixed here
            className="w-full"
          />
        </div>
        <button
          type="submit"
          disabled={!reason || !date}
          className={`w-full p-2 rounded text-white ${
            !reason || !date ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          Submit Request
        </button>
      </form>
    </div>
  );
};

export default AbsenceRequestForm;
