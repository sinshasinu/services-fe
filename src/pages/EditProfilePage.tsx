// Import React hooks
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Import authentication context
import { useAuth } from "../context/AuthContext";
// Import API function to update profile
import { updateUserProfile } from "../api/endpoints/users";
// Import toast notifications
import { toast } from "react-toastify";

// Edit profile page - allows user to edit profile information
export default function EditProfilePage() {
  // Get navigation function
  const navigate = useNavigate();
  // Get current user data
  const { currentUser } = useAuth();
  // Track loading state
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    first_name: currentUser?.first_name || "",
    last_name: currentUser?.last_name || "",
    email: currentUser?.email || "",
    profile_picture: null as File | null,
  });

  // Preview image URL
  const [previewUrl, setPreviewUrl] = useState(currentUser?.profile_picture || "");

  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle profile picture upload
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Update form data with new file
      setFormData((prev) => ({ ...prev, profile_picture: file }));
      
      // Create preview URL from file
      const reader = new FileReader();
      reader.onload = () => {
        // Set preview URL when file is loaded
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Return if not user or loading
    if (!currentUser || isLoading) return;
    
    setIsLoading(true);
    try {
      // Create FormData for multipart request (required for file uploads)
      const payload = new FormData();
      // Add user ID (required by backend for update)
      payload.append("id", String(currentUser.id));
      // Add user fields
      payload.append("first_name", formData.first_name);
      payload.append("last_name", formData.last_name);
      payload.append("email", formData.email);
      // Add profile picture if new one was selected
      if (formData.profile_picture) {
        payload.append("profile_picture", formData.profile_picture);
      }

      // Call API to update profile
      const response = await updateUserProfile(payload);
      
      // 🔍 DEBUG: Log response
      console.log("🔍 DEBUG - Update profile response:", response);
      
      // Update localStorage with new user data
      if (response.data?.data) {
        const updatedUser = response.data.data;
        console.log("🔍 DEBUG - Updating localStorage with:", updatedUser);
        localStorage.setItem("services_user", JSON.stringify(updatedUser));
      }
      
      // Show success message
      toast.success("Profile updated successfully!");
      
      // Redirect to home and reload to refresh auth context
      window.location.href = "/";
    } catch (error: any) {
      // Show error message from backend or generic error
      const errorMessage = error.response?.data?.message || "Failed to update profile";
      toast.error(errorMessage);
      console.error("Profile update error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Edit profile section
    <section className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Edit Profile</h1>
        <p className="mt-2 text-sm text-slate-600">Update your profile information and picture.</p>
      </div>

      {/* Edit profile form */}
      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
        {/* Profile picture section */}
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-slate-900">Profile Picture</h2>

          {/* Current profile picture preview */}
          <div className="mt-4 flex items-center gap-4">
            <img
              src={
                previewUrl
                  ? previewUrl
                  : currentUser?.profile_picture
                    ? `http://127.0.0.1:8000${currentUser.profile_picture}`
                    : "/default-avatar.svg"
              }
              alt="profile preview"
              className="h-24 w-24 rounded-full object-cover border-2 border-slate-200"
              onError={(e) => (e.currentTarget.src = "/default-avatar.svg")}
            />
            {/* Upload button */}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              id="profile-picture-input"
            />
            <label
              htmlFor="profile-picture-input"
              className="cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Change Picture
            </label>
          </div>
        </div>

        {/* Personal information section */}
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-slate-900">Personal Information</h2>

          {/* First name input */}
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">First Name</label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
              />
            </div>

            {/* Last name input */}
            <div>
              <label className="block text-sm font-medium text-slate-700">Last Name</label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
              />
            </div>

            {/* Email input */}
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Form actions */}
        <div className="flex gap-3">
          {/* Save button */}
          <button
            type="submit"
            disabled={isLoading}
            className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed">
            {isLoading ? "Saving..." : "Save Changes"}
          </button>
          {/* Cancel button */}
          <button
            type="button"
            onClick={() => navigate("/")}
            disabled={isLoading}
            className="rounded-lg border border-slate-200 bg-white px-6 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50">
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
