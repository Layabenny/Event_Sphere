// Sidebar.js — added Check-In link
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { to: "/dashboard", label: "Dashboard",   icon: "📊" },
    { to: "/events",    label: "Events",       icon: "🎉" },
    { to: "/create",    label: "Create Event", icon: "➕" },
    { to: "/checkin",   label: "Check-In",     icon: "📷" },
  ];

  return (
    <div className="w-64 bg-gray-800 p-5 min-h-screen">
      <h2 className="text-2xl text-purple-500 mb-8 font-bold">Menu</h2>

      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
              location.pathname === link.to
                ? "bg-purple-600 text-white"
                : "text-gray-400 hover:text-white hover:bg-gray-700"
            }`}
          >
            <span>{link.icon}</span>
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}