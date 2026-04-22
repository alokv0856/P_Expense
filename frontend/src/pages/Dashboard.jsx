import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [password, setPassword] = useState({});
  const [course, setCourse] = useState("");

  // Protect route
  if (!token) {
    navigate("/");
  }

  const updatePassword = async () => {
    try {
      await API.put("/update-password", password, {
        headers: { Authorization: token }
      });
      alert("Password updated");
    } catch {
      alert("Error updating password");
    }
  };

  const updateCourse = async () => {
    try {
      await API.put("/update-course", { course }, {
        headers: { Authorization: token }
      });
      alert("Course updated");
    } catch {
      alert("Error updating course");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div>
      <h2>Dashboard</h2>

      {/* Update Password */}
      <h3>Update Password</h3>
      <input placeholder="Old Password"
        onChange={e => setPassword({ ...password, oldPassword: e.target.value })} />
      <input placeholder="New Password"
        onChange={e => setPassword({ ...password, newPassword: e.target.value })} />
      <button onClick={updatePassword}>Update Password</button>

      {/* Change Course */}
      <h3>Change Course</h3>
      <input placeholder="New Course"
        onChange={e => setCourse(e.target.value)} />
      <button onClick={updateCourse}>Update Course</button>

      {/* Logout */}
      <br /><br />
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;