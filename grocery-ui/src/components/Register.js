import { useState } from "react";
import { register } from "../services/api";
import "./Auth.css";

function Register({ goToLogin }) {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER"
  });

  const handleRegister = async () => {
    try {
      await register(form);
      alert("Registered successfully");
      goToLogin();
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-box">
        <h2>Register</h2>

        <input placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <input placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })} />

        <input type="password" placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} />

        <select
          onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button onClick={handleRegister}>Register</button>

        <p onClick={goToLogin}>Already have account? Login</p>
      </div>

    </div>
  );
}

export default Register;