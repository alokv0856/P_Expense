import { useState } from "react";
import API from "../api/api";
import "./Form.css";

function Register() {
  const [form, setForm] = useState({});

  const handleRegister = async () => {
    try {
      await API.post("/register", form);
      alert("Registered Successfully");
    } catch {
      alert("Email already exists");
    }
  };

  return (
    <div>
      <h2>Register</h2>

      <input placeholder="Name"
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <input placeholder="Email"
        onChange={e => setForm({ ...form, email: e.target.value })} />

      <input type="password" placeholder="Password"
        onChange={e => setForm({ ...form, password: e.target.value })} />

      <input placeholder="Course"
        onChange={e => setForm({ ...form, course: e.target.value })} />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;