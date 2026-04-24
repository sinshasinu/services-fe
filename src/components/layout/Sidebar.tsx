// Import routing and React hooks
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

// Import navigation items and sidebar state
import { navItems } from "./Navitems";
import { useSidebar } from "../../context/SidebarContext";

// Sidebar component - left navigation menu
export default function Sidebar() {
  // Get current page URL path
  const { pathname } = useLocation();
  // Get sidebar state (open/close)
  const { isOpen, close } = useSidebar();
  // Track which menu items are expanded
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    Services: true, // Services menu starts expanded
    Requests: true, // Requests menu starts expanded
  });

  // Toggle menu open/close state
  const toggleMenu = (label: string) => {
    setOpenMenus((previous) => ({ ...previous, [label]: !previous[label] }));
  };

  return (
    <>
      {/* Mobile backdrop overlay */}
      <div className={`fixed inset-0 z-30 bg-slate-900/30 lg:hidden ${isOpen ? "block" : "hidden"}`} onClick={close} />
      {/* Sidebar container */}
      <aside
        className={[
          "fixed left-0 top-16 bottom-0 z-40 w-64 border-r border-slate-200 bg-white transition-transform lg:static lg:top-0 lg:block lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full", // Show/hide on mobile
        ].join(" ")}
      >
        {/* Navigation menu */}
        <nav className="space-y-2 p-4">
          {/* Loop through all navigation items */}
          {navItems.map((item) => {
            // Check if current item is active
            const isDirectActive = item.href ? pathname === item.href : false;

            // Render expandable menu items (Services, Requests)
            if (item.children?.length) {
              // Check if any child route is active
              const hasActiveChild = item.children.some((child) => pathname.startsWith(child.href));
              return (
                <div key={item.label} className="space-y-1">
                  {/* Menu header button */}
                  <button
                    type="button"
                    onClick={() => toggleMenu(item.label)} // Toggle child menu
                    className={[
                      "flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium",
                      hasActiveChild ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-100", // Active style
                    ].join(" ")}
                  >
                    {/* Icon and label */}
                    <span className="flex items-center gap-3">
                      {item.icon}
                      {item.label}
                    </span>
                    {/* Expand/collapse indicator */}
                    <span>{openMenus[item.label]}</span>
                  </button>

                  {/* Child menu items (only show if expanded) */}
                  {openMenus[item.label] ? (
                    <div className="ml-5 space-y-1 border-l border-slate-200 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          onClick={close} // Close mobile sidebar after click
                          className={[
                            "block rounded-lg px-3 py-2 text-sm",
                            pathname === child.href // Highlight active link
                              ? "bg-slate-100 font-medium text-slate-900"
                              : "text-slate-600 hover:bg-slate-50",
                          ].join(" ")}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            }

            // Render simple link items (Dashboard, Quick Add, Explore)
            return (
              <Link
                key={item.label}
                to={item.href || "/"}
                onClick={close} // Close mobile sidebar after click
                className={[
                  "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium",
                  isDirectActive ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-100", // Active style
                ].join(" ")}
              >
                {/* Icon and label */}
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
