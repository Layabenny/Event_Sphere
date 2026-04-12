export default function EventCard({ event, onBook }) {
  return (
    <div className="bg-gray-800 p-5 rounded-xl shadow-lg hover:scale-105 transition">
      <h3 className="text-xl font-bold">{event.name}</h3>
      <p className="text-gray-400">{event.venue}</p>

      <button
        onClick={() => onBook(event.id)}
        className="mt-4 bg-purple-600 px-4 py-2 rounded hover:bg-purple-700">
        Book Ticket
      </button>
    </div>
  );
}