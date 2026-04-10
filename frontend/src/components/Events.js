import { useEffect, useState } from "react";
import API from "../api";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    API.get("/events").then(res => setEvents(res.data));
  }, []);

  const filtered = events.filter(e =>
    e.category?.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
  <h2>📅 Events</h2>

  <input
    placeholder="Filter by category"
    onChange={e => setFilter(e.target.value)}
  />

  {filtered.map(e => (
    <div key={e.id} className="card">
      <h3>{e.name}</h3>
      <p>📍 {e.location}</p>
      <p>📅 {e.date}</p>
      <p>🏷 {e.category}</p>
      <p>💰 ₹{e.price}</p>
    </div>
  ))}
</div>
  );
}