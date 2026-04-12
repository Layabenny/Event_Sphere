import React from "react";
import { Link } from "react-router-dom";

export default function UserDashboard() {
  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>👤 User Dashboard</h1>

      <div style={{ marginTop: "20px" }}>
        <Link to="/events">🎉 View Events</Link><br />
        <Link to="/my-bookings">🎟 My Bookings</Link>
      </div>

      <p style={{ marginTop: "20px", color: "gray" }}>
        You can only book tickets and view your bookings.
      </p>
    </div>
  );
}