// src/components/HabitDashboard.js
import React, { useState, useEffect, useCallback } from "react";
import API from "../services/api";

function HabitDashboard({ user, setUser }) {
  const [habits, setHabits] = useState([]);
  const [message, setMessage] = useState("");

  const fetchHabits = useCallback(async () => {
    try {
      const response = await API.get(`/habits/user/${user.id}`);
      setHabits(response.data);
    } catch (err) {
      const errorMsg = err.response?.data
        ? JSON.stringify(err.response.data)
        : err.message;
      setMessage("Error fetching habits: " + errorMsg);
    }
  }, [user.id]);

  const completeHabit = async (habitId) => {
    try {
      setHabits(
        habits.map((h) =>
          h.id === habitId ? { ...h, completedToday: true } : h
        )
      );
      await API.put(`/habits/${habitId}/complete`);
    } catch (err) {
      const errorMsg = err.response?.data
        ? JSON.stringify(err.response.data)
        : err.message;
      setMessage("Error completing habit: " + errorMsg);
      fetchHabits();
    }
  };

  const deleteHabit = async (habitId) => {
    try {
      if (window.confirm("Are you sure you want to delete this habit?")) {
        await API.delete(`/habits/${habitId}`);
        fetchHabits();
      }
    } catch (err) {
      const errorMsg = err.response?.data
        ? JSON.stringify(err.response.data)
        : err.message;
      setMessage("Error deleting habit: " + errorMsg);
    }
  };

  const [newHabitName, setNewHabitName] = useState("");
  const [newHabitDesc, setNewHabitDesc] = useState("");

  const createHabit = async () => {
    if (!newHabitName || !newHabitDesc) {
      setMessage("Please enter both name and description.");
      return;
    }

    try {
      await API.post("/habits", {
        name: newHabitName,
        description: newHabitDesc,
        user: { id: user.id },
      });
      setMessage("Habit created successfully!");
      setNewHabitName("");
      setNewHabitDesc("");
      fetchHabits();
    } catch (err) {
      const errorMsg = err.response?.data
        ? JSON.stringify(err.response.data)
        : err.message;
      setMessage("Error creating habit: " + errorMsg);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  return (
    <div
      style={{
        backgroundColor: "#f0f4f8", // Soft light blue for dashboard background
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 6px 15px rgba(0,0,0,0.05)",
        minHeight: "80vh",
      }}
    >
      <h2 style={{ color: "#333" }}>{user.name}'s Habit Dashboard</h2>
      {message && (
        <p style={{ backgroundColor: "#ffeeba", padding: "8px", borderRadius: "4px" }}>
          {message}
        </p>
      )}

      {/* Logout Button */}
      <button
        onClick={() => setUser(null)}
        style={{
          marginBottom: "20px",
          padding: "6px 12px",
          backgroundColor: "#ff9800",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>

      {/* Create Habit Form */}
      <div style={{ marginBottom: "20px" }}>
        <h3>Create New Habit</h3>
        <input
          type="text"
          placeholder="Habit Name"
          value={newHabitName}
          onChange={(e) => setNewHabitName(e.target.value)}
          style={{ padding: "6px", marginRight: "6px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <input
          type="text"
          placeholder="Description"
          value={newHabitDesc}
          onChange={(e) => setNewHabitDesc(e.target.value)}
          style={{ padding: "6px", marginRight: "6px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <button
          onClick={createHabit}
          style={{ padding: "6px 12px", borderRadius: "4px", border: "none", backgroundColor: "#4CAF50", color: "white", cursor: "pointer" }}
        >
          Add Habit
        </button>
      </div>

      {/* Habit List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {habits.length === 0 && <p>No habits yet. Add a new one!</p>}
        {habits
          .sort((a, b) =>
            a.completedToday === b.completedToday ? 0 : a.completedToday ? 1 : -1
          )
          .map((habit) => {
            const isCompleted = habit.completedToday || false;
            return (
              <li
                key={habit.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "10px",
                  padding: "10px",
                  backgroundColor: "#ffffff", // Habit card lighter than dashboard
                  borderRadius: "6px",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
                }}
              >
                <input
                  type="checkbox"
                  checked={isCompleted}
                  onChange={() => completeHabit(habit.id)}
                  disabled={isCompleted}
                  style={{ marginRight: "8px", width: "18px", height: "18px", accentColor: isCompleted ? "green" : "" }}
                />
                <span style={{ flex: 1 }}>
                  <strong>{habit.name}</strong>: {habit.description}
                </span>
                <button
                  onClick={() => deleteHabit(habit.id)}
                  style={{ padding: "4px 8px", borderRadius: "4px", border: "none", backgroundColor: "#f44336", color: "white", cursor: "pointer" }}
                >
                  Delete
                </button>
              </li>
            );
          })}
      </ul>
    </div>
  );
}

export default HabitDashboard;