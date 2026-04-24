// TypeScript interface for user data structure
export interface User {
  id: number;
  username: string;
  email: string;
  first_name?: string; // User's first name (optional)
  last_name?: string; // User's last name (optional)
  is_staff?: boolean; // Admin staff status (optional)
  is_superuser?: boolean; // Super admin status (optional)
  profile_picture?: string | null; // User's profile image URL (optional)
  token?: string; // Authentication token (optional)
}

// TypeScript interface for service data structure
export interface Service {
  id: number; // Unique service ID
  user: number; // ID of service provider (user)
  name: string; // Service name
  description: string; // Service details
  price: string; // Service cost
}

// TypeScript interface for service request data structure
export interface ServiceRequest {
  id: number; // Unique request ID
  service: number; // ID of requested service
  requested_by: number; // ID of user requesting service
  message?: string; // Request message/notes (optional)
  status: "pending" | "accepted" | "rejected"; // Current request status
  created_at?: string; // Request creation date (optional)
}

// TypeScript interface for login API response
export interface LoginResponse {
  message: string; // API response message
  data: User; // User data returned after login
}
