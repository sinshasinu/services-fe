// Import icon components from lucide-react
import { LayoutDashboard, ListChecks, Package } from "lucide-react";

// Define TypeScript interface for navigation item structure
export interface NavItem {
  label: string; // Menu item text
  href?: string; // URL path (optional for expandable menus)
  icon: React.ReactNode; // Icon component to display
  children?: { label: string; href: string }[]; // Submenu items (optional)
}

// Navigation items array - defines all menu items in sidebar
export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: <LayoutDashboard className="h-5 w-5" /> },
  {
    label: "Services",
    icon: <Package className="h-5 w-5" />,
    children: [
      { label: "All Services", href: "/services" },
      { label: "My Services", href: "/my-services" },
      { label: "Add Service", href: "/my-services/create" },
    ],
  },
  {
    label: "Requests",
    icon: <ListChecks className="h-5 w-5" />,
    children: [
      { label: "My Requests", href: "/my-requests" },
      { label: "Service Requests", href: "/service-requests" },
    ],
  },
];
