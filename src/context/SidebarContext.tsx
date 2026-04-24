// Import React hooks for context management
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

// Define shape of sidebar context
interface SidebarContextValue {
  isOpen: boolean; // Whether sidebar is open or closed
  open: () => void; // Function to open sidebar
  close: () => void; // Function to close sidebar
}

// Create sidebar context for managing sidebar state
const SidebarContext = createContext<SidebarContextValue | null>(null);

// Sidebar provider component - wraps dashboard layout
export function SidebarProvider({ children }: { children: ReactNode }) {
  // Track sidebar open/close state
  const [isOpen, setIsOpen] = useState(false);

  // Memoize context value to prevent unnecessary re-renders
  const value = useMemo(
    () => ({
      isOpen,
      open: () => setIsOpen(true), // Open sidebar
      close: () => setIsOpen(false), // Close sidebar
    }),
    [isOpen]
  );

  // Provide sidebar context to all child components
  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

// Hook to use sidebar context - must be inside SidebarProvider
export function useSidebar() {
  // Get context value
  const context = useContext(SidebarContext);
  // Throw error if used outside SidebarProvider
  if (!context) {
    throw new Error("useSidebar must be used inside SidebarProvider");
  }

  // Return sidebar functions and state
  return context;
}
