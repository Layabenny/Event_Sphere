import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import EventCard from "../components/EventCard";

export default function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then(res => res.json())
      .then(setEvents);
  }, []);

  const book = async (id) => {
    const user = JSON.parse(localStorage.getItem("user"));

    await fetch("http://localhost:5000/book", {
      method: "POST",
      body: JSON.stringify({ userId: user.id, eventId: id })
    });

    alert("Ticket Booked 🎉");
  };

  return (
    <Layout>
      <h2 className="text-3xl mb-6 text-purple-500">Events</h2>

      <div className="grid grid-cols-3 gap-6">
        {events.map(e => (
          <EventCard key={e.id} event={e} onBook={book} />
        ))}
      </div>
    </Layout>
  );
}