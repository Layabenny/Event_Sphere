import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import EventCard from "../components/EventCard";
import EventDetail from "../components/EventDetail";
import { useNavigate } from "react-router-dom";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null); // for detail modal
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Split events into two sections
  // "Upcoming" = events whose date is in the future (or first half if no date logic)
  // "Tickets Available" = rest (or events with price > 0)
  const today = new Date();
  const upcoming = events.filter((e) => {
    if (!e.date) return true;
    return new Date(e.date) >= today;
  });
  const withTickets = events.filter((e) => {
    if (!e.date) return false;
    return new Date(e.date) >= today;
  });
  // If all events are upcoming (common during dev), split them manually
  const upcomingSection = upcoming.slice(0, Math.ceil(upcoming.length / 2));
  const ticketsSection = upcoming.slice(Math.ceil(upcoming.length / 2));

  // Called from EventCard — action is "detail" (open modal) or "book" (book ticket)
  const handleAction = async (event, action) => {
    if (action === "detail") {
      setSelectedEvent(event);
      return;
    }
    // action === "book"
    const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
  navigate("/login");
  return;
}

// 🔐 ADD ROLE CHECK HERE
if (user.role !== "user") {
  alert("Only users can book tickets");
  return;
}
    try {
      const res = await fetch("http://localhost:5000/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, eventId: event.id }),
      });
      const data = await res.json();
      if (data.qr) {
        alert("Ticket Booked! 🎉 Check your dashboard for your QR code.");
      } else {
        alert(data.error || "Booking failed. Please try again.");
      }
    } catch {
      alert("Could not connect to server.");
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64 text-gray-400">
          Loading events...
        </div>
      </Layout>
    );
  }



  return (
    <Layout>
      {/* ========== SECTION 1: UPCOMING EVENTS ========== */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          🎉 Upcoming Events
        </h2>

        {upcomingSection.length === 0 ? (
          <p className="text-gray-500">No upcoming events found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingSection.map((e) => (
              <EventCard
                key={e.id}
                event={e}
                onBook={handleAction}
                badgeType="upcoming"
              />
            ))}
          </div>
        )}
      </div>

      {/* ========== SECTION 2: EVENTS WITH TICKETS AVAILABLE ========== */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          🎵 Events With Tickets Available
        </h2>

        {ticketsSection.length === 0 ? (
          <p className="text-gray-500">No events with tickets available.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ticketsSection.map((e) => (
              <EventCard
                key={e.id}
                event={e}
                onBook={handleAction}
                badgeType="tickets"
              />
            ))}
          </div>
        )}
      </div>

      {/* ========== EVENT DETAIL MODAL ========== */}
      {selectedEvent && (
        <EventDetail
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onBook={handleAction}
        />
      )}
    </Layout>
  );
}