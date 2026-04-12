import { useEffect, useState } from "react";

export default function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then(res => res.json())
      .then(setEvents);
  }, []);

  const bookTicket = async (eventId) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Please login first");
    return;
  }

  const res = await fetch("http://localhost:5000/book", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      userId: user.id,
      eventId
    })
  });

  const data = await res.json();

  // save QR
  localStorage.setItem("qr", data.qr);

  window.location.href = "/ticket";
};

  return (
    <div className="min-h-screen p-6 bg-gray-900 text-white">
      <h2 className="text-3xl text-purple-500 mb-6">Explore Events</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {events.map(e => (
          <div key={e.id} className="bg-gray-800 p-5 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold">{e.name}</h3>

            <p className="text-gray-400 mt-2">📅 {e.date}</p>
            <p className="text-gray-400">📍 {e.venue}</p>
            <p className="text-gray-400">🎟 ₹{e.price}</p>

            <button
  onClick={() => bookTicket(e.id)}
  className="mt-4 w-full bg-purple-600 p-2 rounded hover:bg-purple-700">
  Book Ticket
</button>
          </div>
        ))}
      </div>
    </div>
  );
}