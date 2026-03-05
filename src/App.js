// src/App.js
import React, { useState } from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";
import HabitDashboard from "./components/HabitDashboard";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div
      className="App"
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#fdfdfd",
        borderRadius: "10px",
        boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
      }}
    >
      {!user ? (
        <>
          <h1 style={{ textAlign: "center", color: "#4CAF50" }}>Habit Tracker</h1>
          <div style={{ display: "flex", justifyContent: "space-around", marginTop: "20px" }}>
            <div
              style={{
                flex: 1,
                marginRight: "10px",
                padding: "15px",
                backgroundColor: "#f0fff0",
                borderRadius: "8px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
              }}
            >
              <Signup />
            </div>
            <div
              style={{
                flex: 1,
                marginLeft: "10px",
                padding: "15px",
                backgroundColor: "#f0f8ff",
                borderRadius: "8px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
              }}
            >
              <Login setUser={setUser} />
            </div>
          </div>
        </>
      ) : (
        <HabitDashboard user={user} setUser={setUser} />
      )}
    </div>
  );
}

export default App;