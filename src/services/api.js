import axios from "axios";

// Create an Axios instance with base URL
const API = axios.create({
  baseURL: "http://localhost:8080", // Your Spring Boot backend
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;