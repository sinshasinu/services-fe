// Import React type for children
import type { ReactNode } from "react";

// Reusable card component - displays content in a styled box
export default function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  // Render card container with rounded borders and white background
  return (
    <div className={`rounded-xl border border-slate-200 bg-white ${className}`}>
      {/* Card content */}
      {children}
    </div>
  );
}
