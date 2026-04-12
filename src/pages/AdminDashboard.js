import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetch("http://localhost:5000/admin-stats")
      .then(res => res.json())
      .then(setStats);
  }, []);

  return (
    <div className="p-6 text-white">
      <h2 className="text-3xl text-purple-500 mb-6">Admin Dashboard 👑</h2>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl">
          Users: {stats.users}
        </div>

        <div className="bg-gray-800 p-6 rounded-xl">
          Events: {stats.events}
        </div>

        <div className="bg-gray-800 p-6 rounded-xl">
          Tickets: {stats.tickets}
        </div>
      </div>
    </div>
  );
}