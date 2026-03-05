// src/components/Signup.js
import React, { useState } from "react";
import API from "../services/api";

function Signup() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async () => {
    if (!name || !password) {
      setMessage("Please enter both username and password.");
      return;
    }

    try {
      const response = await API.post("/signup", { name, password });
      setMessage(response.data);
      setName("");
      setPassword("");
    } catch (err) {
      setMessage("Error: " + (err.response?.data || err.message));
    }
  };

  return (
    <div>
      <h2 style={{ textAlign: "center", color: "#4CAF50" }}>Signup</h2>
      <input
        type="text"
        placeholder="Username"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <button
        onClick={handleSignup}
        style={{
          width: "100%",
          padding: "8px",
          borderRadius: "5px",
          border: "none",
          backgroundColor: "#4CAF50",
          color: "white",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Signup
      </button>
      {message && <p style={{ color: "#d32f2f", marginTop: "10px" }}>{message}</p>}
    </div>
  );
}

export default Signup;