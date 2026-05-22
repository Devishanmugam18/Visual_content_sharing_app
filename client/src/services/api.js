// Create axios instance with baseURL http://localhost:3000/api
// Export api instance

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
});

export default api;
