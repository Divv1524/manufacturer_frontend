import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary hardcoded credentials
    if (username === "admin" && password === "12345") {
      localStorage.setItem("token", "loggedin");
      toast.success("Login successful!");
      navigate("/home");
    } else {
      toast.error("Invalid username or password");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
      <form
        onSubmit={handleSubmit}
        style={{
          padding: "30px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          width: "320px",
          backgroundColor: "#f9f9f9",
        }}
      >
        <h2>Login</h2>
        <div>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>
        <div style={{ marginTop: "15px" }}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>
        <button type="submit" style={{ marginTop: "20px", width: "100%", padding: "10px", background: "#0d6efd", color: "white" }}>
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
