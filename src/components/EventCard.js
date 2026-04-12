export default function EventCard({ event, onBook, badgeType }) {
  // badgeType: "upcoming" | "tickets"

  const badgeStyle =
    badgeType === "upcoming"
      ? "bg-blue-600 text-white"
      : "bg-yellow-500 text-gray-900";

  const badgeLabel =
    badgeType === "upcoming" ? "Upcoming" : "Tickets Available";

  return (
    <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-purple-900 hover:scale-[1.02] transition-all duration-200">

      {/* CLICKABLE IMAGE — opens detail modal */}
      <div
        className="relative w-full h-48 bg-gray-700 cursor-pointer group"
        onClick={() => onBook(event, "detail")}
      >
        {event.image ? (
          <img
            src={event.image}
            alt={event.name}
            className="w-full h-full object-cover group-hover:brightness-75 transition duration-200"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "flex";
            }}
          />
        ) : null}

        {/* Fallback if no image */}
        <div
          className="absolute inset-0 flex items-center justify-center text-gray-500 text-sm bg-gray-700"
          style={{ display: event.image ? "none" : "flex" }}
        >
          📅 No Image
        </div>

        {/* Hover overlay hint */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-200">
          <span className="bg-black bg-opacity-60 text-white text-xs px-3 py-1 rounded-full">
            View Details
          </span>
        </div>

        {/* BADGE — top left */}
        <span
          className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full ${badgeStyle}`}
        >
          {badgeLabel}
        </span>
      </div>

      {/* CARD BODY */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-white mb-3">{event.name}</h3>

        <div className="flex flex-col gap-1 mb-4">
          {event.date && (
            <p className="text-gray-400 text-sm flex items-center gap-2">
              <span>📅</span> {event.date}
            </p>
          )}
          {event.venue && (
            <p className="text-gray-400 text-sm flex items-center gap-2">
              <span>📍</span> {event.venue}
            </p>
          )}
          {event.price !== undefined && (
            <p className="text-gray-400 text-sm flex items-center gap-2">
              <span>🏆</span>{" "}
              {event.price === 0 || event.price === "0"
                ? "Free"
                : `₹${event.price}`}
            </p>
          )}
        </div>

        <button
          onClick={() => onBook(event, "book")}
          className="w-full bg-purple-600 py-2 rounded-lg text-white text-sm font-semibold hover:bg-purple-700 transition"
        >
          Book Ticket
        </button>
      </div>
    </div>
  );
}