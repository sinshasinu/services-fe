// Import routing and context hooks
import { Link } from "react-router-dom";

// Import sidebar state management
import { useSidebar } from "../../context/SidebarContext";
// Import profile and settings components
import ProfileDropdown from "./ProfileDropdown";
import SettingsDrawer from "./SettingsDrawer";

// Header component - top navigation bar
export default function Header() {
  // Get sidebar open function
  const { open } = useSidebar();

  return (
    // Sticky header container at top
    <header className="sticky top-0 z-20 h-16 border-b border-slate-200 bg-white">
      {/* Header content */}
      <div className="flex h-full items-center justify-between px-4 lg:px-6">
        {/* Left side: Menu button and logo */}
        <div className="flex items-center gap-3">
          {/* Mobile menu toggle button (hidden on desktop) */}
          <button
            type="button"
            onClick={open} // Open sidebar on mobile
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            {/* Hamburger menu icon */}
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
          {/* Logo link - goes to home */}
          <Link to="/" className="flex items-center gap-3">
            {/* Logo icon with S letter */}
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white">
              S
            </div>
            {/* Logo text */}
            <span className="text-lg font-semibold text-slate-900">Service Portal</span>
          </Link>
        </div>

        {/* Right side: Settings and profile menu */}
        <div className="flex items-center gap-2">
          {/* Settings icon and drawer */}
          <SettingsDrawer />
          {/* User profile and logout button */}
          <ProfileDropdown />
        </div>
      </div>
    </header>
  );
}
