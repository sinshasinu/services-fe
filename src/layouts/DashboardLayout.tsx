// Import routing component for page content
import { Outlet } from "react-router-dom";

// Import sidebar state provider
import { SidebarProvider } from "../context/SidebarContext";
// Import layout components
import { Footer, Header, Sidebar, TabBar } from "../components/layout";

// Main dashboard layout component - wraps all protected pages
export default function DashboardLayout() {
  return (
    // Provide sidebar state management
    <SidebarProvider>
      {/* Main container with light gray background */}
      <div className="min-h-screen bg-slate-50">
        {/* Top header with logo and profile */}
        <Header />
        {/* Main content area */}
        <div className="flex min-h-[calc(100vh-64px)]">
          {/* Left sidebar navigation */}
          <Sidebar />
          {/* Page content container */}
          <div className="flex min-w-0 flex-1 flex-col lg:ml-0">
            {/* Render page content dynamically */}
            <main className="flex-1 p-4 lg:p-6">
              {/* This is where Dashboard, Services, Requests pages load */}
              <Outlet />
            </main>
            {/* Footer at bottom */}
            <Footer />
          </div>
        </div>
        {/* Mobile bottom navigation */}
        <TabBar />
      </div>
    </SidebarProvider>
  );
}
      