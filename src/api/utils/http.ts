// Import axios HTTP client library
import axios from "axios";

// Import API base URL configuration
import { API_BASE } from "../config";
// Import token normalization helper
import { normalizeToken } from "./common";

// Create axios instance with base URL
const http = axios.create({
  baseURL: API_BASE,
});

// Add request interceptor to attach authentication token
http.interceptors.request.use((config) => {
  // Get token from local storage
  const rawToken = localStorage.getItem("services_token");
  console.log("🔍 DEBUG - Raw token from localStorage:", rawToken);
  
  const token = normalizeToken(rawToken);
  console.log("🔍 DEBUG - Normalized token:", token);
  
  // If token exists, add to Authorization header
  if (token) {
    config.headers.Authorization = token;
    console.log("🔍 DEBUG - Authorization header set to:", token);
  } else {
    console.warn("⚠️ WARNING - No token found! Request will be unauthorized");
  }

  console.log("🔍 DEBUG - Making request to:", config.url, "Headers:", config.headers);
  return config;
});

// Export configured HTTP client for API calls
export default http;
