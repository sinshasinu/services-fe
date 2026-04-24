// Import routing components
import { Navigate, Outlet, useLocation } from "react-router-dom";

// Import authentication hook
import { useAuth } from "../context/AuthContext";

// Protected route component - only logged-in users can access
export default function PrivateRoute() {
  // Get authentication token
  const { token } = useAuth();
  // Get current page location
  const location = useLocation();

  // If no token, redirect to login page
  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Otherwise render protected page
  return <Outlet />;
}
