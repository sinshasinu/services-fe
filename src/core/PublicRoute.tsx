// Import routing components
import { Navigate, Outlet } from "react-router-dom";

// Import authentication hook
import { useAuth } from "../context/AuthContext";

// Public route component - only non-logged-in users can access
export default function PublicRoute() {
  // Get authentication token
  const { token } = useAuth();

  // If already logged in, redirect to dashboard
  if (token) {
    return <Navigate to="/" replace />;
  }

  // Otherwise render public page (login/register)
  return <Outlet />;
}
