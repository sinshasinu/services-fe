// Import HTTP utility for making API requests
import http from "../utils/http";
// Import API endpoint URLs
import { API_ENDPOINTS } from "./api_endpoints";

// Import TypeScript types
import type { LoginResponse, User } from "../../types";

// API function to log in user with email and password
export function loginUser(payload: { email: string; password: string }) {
  // POST request to login endpoint with credentials
  return http.post<LoginResponse>(API_ENDPOINTS.auth.login, payload);
}

// API function to register new user
export function registerUser(payload: FormData | {
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  password: string;
}) {
  // POST request to register endpoint with user data
  return http.post(API_ENDPOINTS.auth.register, payload);
}

// API function to update user profile (with picture)
export function updateUserProfile(payload: FormData) {
  // POST request to update user profile with ID and data
  return http.post(API_ENDPOINTS.auth.users, payload);
}

// API function to fetch all users
export function getUsers() {
  // GET request to users list endpoint
  return http.get<User[]>(API_ENDPOINTS.auth.users);
}
