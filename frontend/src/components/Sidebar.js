import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-800 p-5">
      <h2 className="text-2xl text-purple-500 mb-8">Menu</h2>

      <nav className="flex flex-col gap-4">
        <Link to="/dashboard" className="hover:text-purple-400">Dashboard</Link>
        <Link to="/events" className="hover:text-purple-400">Events</Link>
        <Link to="/create" className="hover:text-purple-400">Create Event</Link>
      </nav>
    </div>
  );
}