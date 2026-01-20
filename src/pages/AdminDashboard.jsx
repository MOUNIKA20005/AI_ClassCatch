import React, { useEffect, useState } from "react";
import axios from "axios";


const AdminDashboard = () => {
  const [users, setUsers] = useState([]);

  // ✅ Fetch all users
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/admin/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);

  // ✅ Approve teacher
  const approveTeacher = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/approve/${id}`);
      alert("Teacher approved!");
      // refresh list
      setUsers(users.map(u => u._id === id ? { ...u, isApproved: true } : u));
    } catch (error) {
      alert("Error approving teacher");
    }
  };

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>
      <h3>All Users</h3>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Approved</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.isApproved ? "✅" : "❌"}</td>
              <td>
                {user.role === "teacher" && !user.isApproved && (
                  <button onClick={() => approveTeacher(user._id)}>
                    Approve
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
