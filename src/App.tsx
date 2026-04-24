// Import routing components
import { Routes, Route } from "react-router-dom";
// Import notification container
import { ToastContainer } from "react-toastify";

// Import authentication provider
import { AuthProvider } from "./context/AuthContext";
// Import route protection components
import PrivateRoute from "./core/PrivateRoute";
import PublicRoute from "./core/PublicRoute";
import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import ServicesPage from "./pages/dashboard/services";
import ServiceDetailPage from "./pages/dashboard/services/detail";
import MyServicesPage from "./pages/dashboard/my-services";
import MyServiceDetailPage from "./pages/dashboard/my-services/detail";
import MyRequestsPage from "./pages/dashboard/my-requests";
import MyRequestDetailPage from "./pages/dashboard/my-requests/detail";
import ServiceRequestsPage from "./pages/dashboard/service-requests";
import ServiceRequestDetailPage from "./pages/dashboard/service-requests/detail";
import EditProfilePage from "./pages/EditProfilePage";
import NotFoundPage from "./pages/NotFound";

// Main application component with all routes
export default function App() {
  return (
    // Wrap entire app with authentication context
    <AuthProvider>
      {/* Global notification container */}
      <ToastContainer position="top-right" autoClose={2500} theme="colored" />
      {/* Define all application routes */}
      <Routes>
        <Route element={<PublicRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>
        </Route>

        <Route element={<PrivateRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:id" element={<ServiceDetailPage />} />
            <Route path="/my-services" element={<MyServicesPage />} />
            <Route path="/my-services/create" element={<MyServiceDetailPage />} />
            <Route path="/my-services/edit/:id" element={<MyServiceDetailPage />} />
            <Route path="/my-requests" element={<MyRequestsPage />} />
            <Route path="/my-requests/:id" element={<MyRequestDetailPage />} />
            <Route path="/service-requests" element={<ServiceRequestsPage />} />
            <Route path="/service-requests/:id" element={<ServiceRequestDetailPage />} />
            <Route path="/edit-profile" element={<EditProfilePage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  );
}
