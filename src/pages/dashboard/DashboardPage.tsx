// Import React hooks
import { useEffect, useState } from "react";

// Import API functions
import { getMyRequests, getServiceOwnerRequests, getServices } from "../../api/endpoints";
// Import UI components
import Card from "../../components/ui/Card";
// Import authentication context
import { useAuth } from "../../context/AuthContext";
// Import TypeScript types
import type { Service } from "../../types";

// Dashboard home page component - shows statistics overview
export default function DashboardPage() {
  // Get current logged-in user
  const { currentUser } = useAuth();
  // State for storing dashboard statistics
  const [stats, setStats] = useState({
    totalServices: 0, // Total services in system
    myServices: 0, // Services created by current user
    myRequests: 0, // Service requests made by user
    ownerRequests: 0, // Service requests for user's services
  });

  // Fetch statistics on component mount and when user changes
  useEffect(() => {
    // Define async function to load data
    const load = async () => {
      // Fetch data from 3 API endpoints in parallel
      const [servicesResponse, myRequestsResponse, ownerRequestsResponse] = await Promise.all([
        getServices(), // Get all services
        getMyRequests(), // Get my requests
        getServiceOwnerRequests(), // Get requests for my services
      ]);
      // Extract services data
      const services = servicesResponse.data;
      // Update stats state with fetched data
      setStats({
        totalServices: services.length, // Count all services
        myServices: services.filter((service: Service) => service.user === currentUser?.id).length, // Count user's services
        myRequests: myRequestsResponse.data.length, // Count requests made by user
        ownerRequests: ownerRequestsResponse.data.length, // Count requests received
      });
    };

    // Call load function
    void load();
  }, [currentUser]); // Re-run if user changes

  // Define stat cards to display
  const cards = [
    { label: "All Services", value: stats.totalServices }, // Total services
    { label: "My Services", value: stats.myServices }, // User's services
    { label: "My Requests", value: stats.myRequests }, // Requests made
    { label: "Service Requests", value: stats.ownerRequests }, // Requests received
  ];

  return (
    // Dashboard section
    <section className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-2 text-sm text-slate-600">Quick overview of your services and requests.</p>
      </div>

      {/* Grid of stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Render each stat card */}
        {cards.map((card) => (
          <Card key={card.label} className="p-5">
            {/* Card label */}
            <p className="text-sm text-slate-500">{card.label}</p>
            {/* Card stat number */}
            <p className="mt-3 text-3xl font-bold text-slate-900">{card.value}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
