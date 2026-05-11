import { useState } from "react";
import { login } from "../services/api";
import "./Auth.css";

function Login({ setToken, goToRegister }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await login({ email, password });

      if (res.token) {
        localStorage.setItem("token", res.token);
        setToken(res.token);
      } else {
        alert("Invalid credentials");
      }
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-box">
        <h2>Login</h2>

        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password"
          onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleLogin}>Login</button>

        <p onClick={goToRegister}>New user? Register</p>
      </div>

    </div>
  );
}

export default Login;