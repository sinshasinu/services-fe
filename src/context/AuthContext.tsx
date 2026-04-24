// Import React hooks for state and context management
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
// Import login API function
import { loginUser } from "../api/endpoints/users";
// Import TypeScript types
import type { User } from "../types";

// Define shape of authentication context
interface AuthContextValue {
  token: string; // JWT token for API authentication
  currentUser: User | null; // Currently logged-in user data
  login: (credentials: { email: string; password: string }) => Promise<void>; // Login function
  logout: () => void; // Logout function
}

// Create authentication context for app-wide access
const AuthContext = createContext<AuthContextValue | null>(null);

// Helper function to read user from local storage
function readStoredUser() {
  // Get stored user JSON from local storage
  const raw = localStorage.getItem("services_user");
  if (!raw) {
    return null;
  }

  try {
    // Parse and return user object
    return JSON.parse(raw) as User;
  } catch {
    // Clear storage if JSON is corrupted
    localStorage.removeItem("services_user");
    return null;
  }
}

// Authentication provider component - wraps entire app
export function AuthProvider({ children }: { children: ReactNode }) {
  // Load token from local storage or set empty string
  const [token, setToken] = useState(localStorage.getItem("services_token") || "");
  // Load user from local storage or set null
  const [currentUser, setCurrentUser] = useState<User | null>(readStoredUser());

  // Handle user login with email and password
  const login = async (credentials: { email: string; password: string }) => {
    // Call login API
    const response = await loginUser(credentials);
    // Extract token from response
    const authToken = response.data.data.token || "";
    // Extract user data from response
    const user = response.data.data;

    // 🔍 DEBUG: Log the token received
    console.log("🔍 DEBUG - Token received from login:", authToken);

    // Save token to local storage
    localStorage.setItem("services_token", authToken);
    // 🔍 DEBUG: Log what was saved to localStorage
    console.log("🔍 DEBUG - Token saved to localStorage:", localStorage.getItem("services_token"));
    
    // Save user to local storage
    localStorage.setItem("services_user", JSON.stringify(user));

    // Update state with token
    setToken(authToken);
    // Update state with user
    setCurrentUser(user);
    
    // 🔍 DEBUG: Log final state
    console.log("🔍 DEBUG - Auth state updated. Token:", authToken, "User:", user);
  };

  // Handle user logout - clear all stored data
  const logout = () => {
    // Remove token from storage
    localStorage.removeItem("services_token");
    // Remove user from storage
    localStorage.removeItem("services_user");
    // Clear token state
    setToken("");
    // Clear user state
    setCurrentUser(null);
  };

  // Memoize context value to prevent unnecessary re-renders
  const value = useMemo(
    () => ({
      token,
      currentUser,
      login,
      logout,
    }),
    [token, currentUser]
  );

  // Provide auth context to all child components
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook to use authentication context - must be inside AuthProvider
export function useAuth() {
  // Get context value
  const context = useContext(AuthContext);
  // Throw error if used outside AuthProvider
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  // Return auth functions and state
  return context;
}
