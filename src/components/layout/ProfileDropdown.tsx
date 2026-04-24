// Import routing and context hooks
import { useNavigate } from "react-router-dom";

// Import authentication context
import { useAuth } from "../../context/AuthContext";

// Profile dropdown component - shows user info and logout button
export default function ProfileDropdown() {
  // Get navigation function
  const navigate = useNavigate();
  // Get current user data and logout function
  const { currentUser, logout } = useAuth();

  // Handle logout - logout and redirect to login
  const handleLogout = () => {
    // Clear user session
    logout();
    // Redirect to login page
    navigate("/login");
  };

  return (
    // Profile section container
    <div className="flex items-center gap-3">
      {/* ✅ CLICKABLE PROFILE - navigate to edit profile */}
      <div
        onClick={() => navigate("/edit-profile")}
        className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition">
        {/* Profile Image */}
        <img
          src={
            currentUser?.profile_picture
              ? `http://127.0.0.1:8000${currentUser.profile_picture}`
              : "/default-avatar.svg" // fallback image
          }
          alt="profile"
          className="h-10 w-10 rounded-full object-cover border"
          onError={(e) => (e.currentTarget.src = "/default-avatar.svg")}
        />
        {/* User info section (hidden on mobile) */}
        <div className="hidden text-right sm:block">
          {/* Display user's full name or username */}
          <p className="text-sm font-semibold text-slate-900">
            {currentUser?.first_name || currentUser?.username || "User"}
          </p>
          {/* Display user's email */}
          <p className="text-xs text-slate-500">{currentUser?.email || currentUser?.username}</p>
        </div>
      </div>

      {/* Logout button */}
      <button
        type="button"
        onClick={handleLogout}
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
      >
        Logout
      </button>
    </div>
  );
}
