import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then((res) => res.json())
      .then((data) => setEvents(data));

    fetch("http://localhost:5000/bookings")
      .then((res) => res.json())
      .then((data) => setBookings(data));
  }, []);

  return (
    <div style={{ padding: "20px", color: "white" }}>
      
      {/* HEADER */}
      <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>
        🛠 Admin Control Panel
      </h1>
      <p style={{ color: "gray" }}>
        Manage your events, bookings and check-ins
      </p>

      {/* STATS CARDS */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        
        <div style={cardStyle}>
          <h2>{events.length}</h2>
          <p>Total Events</p>
        </div>

        <div style={cardStyle}>
          <h2>{bookings.length}</h2>
          <p>Total Bookings</p>
        </div>

      </div>

      {/* QUICK ACTIONS */}
      <h2 style={{ marginTop: "30px" }}>⚡ Quick Actions</h2>

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <Link to="/create" style={buttonStyle}>➕ Create Event</Link>
        <Link to="/checkin" style={buttonStyle}>📱 Check-In Scanner</Link>
        <Link to="/events" style={buttonStyle}>🎉 Manage Events</Link>
      </div>

      {/* RECENT BOOKINGS */}
      <h2 style={{ marginTop: "30px" }}>🎟 Recent Bookings</h2>

      <div style={{ marginTop: "10px" }}>
        {bookings.length === 0 ? (
          <p style={{ color: "gray" }}>No bookings yet</p>
        ) : (
          bookings.slice(-5).reverse().map((b, i) => (
            <div key={i} style={bookingCard}>
              <p><b>User:</b> {b.userId}</p>
              <p><b>Event:</b> {b.eventId}</p>
              <p><b>Status:</b> ✔ Booked</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* STYLES */
const cardStyle = {
  background: "#1f2937",
  padding: "20px",
  borderRadius: "12px",
  flex: 1,
  textAlign: "center"
};

const buttonStyle = {
  background: "#7c3aed",
  padding: "10px 15px",
  borderRadius: "8px",
  color: "white",
  textDecoration: "none"
};

const bookingCard = {
  background: "#111827",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "8px"
};