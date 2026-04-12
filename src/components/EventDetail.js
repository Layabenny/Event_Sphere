export default function EventDetail({ event, onClose, onBook }) {
  if (!event) return null;

  return (
    /* Dark overlay */
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      {/* Modal box — stop click bubbling so clicking inside doesn't close */}
      <div
        className="bg-gray-800 rounded-2xl overflow-hidden w-full max-w-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* IMAGE HEADER */}
        <div className="relative w-full h-64 bg-gray-700">
          {event.image ? (
            <img
              src={event.image}
              alt={event.name}
              className="w-full h-full object-cover"
              onError={(e) => (e.target.style.display = "none")}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500">
              📅 No Image
            </div>
          )}

          {/* Gradient overlay so text is readable over image */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />

          {/* Event name on image */}
          <h2 className="absolute bottom-4 left-6 text-2xl font-bold text-white drop-shadow">
            {event.name}
          </h2>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black bg-opacity-50 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-opacity-80 text-lg"
          >
            ✕
          </button>
        </div>

        {/* DETAIL BODY */}
        <div className="p-6">

          {/* Meta info grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-700 rounded-xl p-4">
              <p className="text-gray-400 text-xs mb-1">Date</p>
              <p className="text-white font-semibold">📅 {event.date || "TBA"}</p>
            </div>
            <div className="bg-gray-700 rounded-xl p-4">
              <p className="text-gray-400 text-xs mb-1">Venue</p>
              <p className="text-white font-semibold">📍 {event.venue || "TBA"}</p>
            </div>
            <div className="bg-gray-700 rounded-xl p-4">
              <p className="text-gray-400 text-xs mb-1">Price</p>
              <p className="text-purple-400 font-bold text-lg">
                {event.price === 0 || event.price === "0"
                  ? "🎟 Free"
                  : `🎟 ₹${event.price}`}
              </p>
            </div>
            <div className="bg-gray-700 rounded-xl p-4">
              <p className="text-gray-400 text-xs mb-1">Status</p>
              <p className="text-green-400 font-semibold">✅ Tickets Available</p>
            </div>
          </div>

          {/* Description if available */}
          {event.description && (
            <div className="mb-6">
              <h3 className="text-gray-400 text-sm mb-2 font-semibold uppercase tracking-wide">
                About this Event
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {event.description}
              </p>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => { onBook(event, "book"); onClose(); }}
              className="flex-1 bg-purple-600 py-3 rounded-xl text-white font-semibold hover:bg-purple-700 transition"
            >
              Book Ticket
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-xl border border-gray-600 text-gray-300 hover:bg-gray-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}