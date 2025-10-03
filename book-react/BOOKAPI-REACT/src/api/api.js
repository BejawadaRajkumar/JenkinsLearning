import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8060/api", // Spring Boot backend base URL
});

export default api;
