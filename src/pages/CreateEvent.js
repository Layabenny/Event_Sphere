import { useState } from "react";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function CreateEvent() {
  const [data, setData] = useState({ name: "", date: "", venue: "", price: "", imageUrl: "" });
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"));

  // Not logged in → login page
  if (!user) {
    navigate("/login");
    return;
  }

  // Not admin → block access
  if (user.role !== "admin") {
    alert("Only admin can create events");
    navigate("/events");
    return;
  }
}, []);

  const handleChange = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));
    if (field === "imageUrl") setPreview(value);
  };

  const create = async () => {
    if (!data.name || !data.date || !data.venue) {
      alert("Please fill in Event Name, Date and Venue.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/create-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.message === "Event created") {
        alert("Event Created Successfully! 🎉");
        setData({ name: "", date: "", venue: "", price: "", imageUrl: "" });
        setPreview("");
      } else {
        alert(result.error || "Something went wrong.");
      }
    } catch {
      alert("Could not connect to server.");
    }
    setLoading(false);
  };

  return (
    <Layout>
      <h2 className="text-3xl font-bold text-purple-400 mb-8">Create Event</h2>

      <div className="max-w-2xl bg-gray-800 rounded-2xl p-8 shadow-xl">

        {/* Event Name */}
        <div className="mb-5">
          <label className="text-gray-400 text-sm mb-1 block">Event Name *</label>
          <input
            className="w-full bg-gray-700 text-white rounded-lg p-3 border border-gray-600 focus:border-purple-500 outline-none"
            placeholder="e.g. Tech Meetup 2026"
            value={data.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
        </div>

        {/* Date */}
        <div className="mb-5">
          <label className="text-gray-400 text-sm mb-1 block">Date *</label>
          <input
            type="date"
            className="w-full bg-gray-700 text-white rounded-lg p-3 border border-gray-600 focus:border-purple-500 outline-none"
            value={data.date}
            onChange={(e) => handleChange("date", e.target.value)}
          />
        </div>

        {/* Venue */}
        <div className="mb-5">
          <label className="text-gray-400 text-sm mb-1 block">Venue *</label>
          <input
            className="w-full bg-gray-700 text-white rounded-lg p-3 border border-gray-600 focus:border-purple-500 outline-none"
            placeholder="e.g. Tech Hub, Bangalore"
            value={data.venue}
            onChange={(e) => handleChange("venue", e.target.value)}
          />
        </div>

        {/* Price */}
        <div className="mb-5">
          <label className="text-gray-400 text-sm mb-1 block">Price (₹) — leave 0 for Free</label>
          <input
            type="number"
            min="0"
            className="w-full bg-gray-700 text-white rounded-lg p-3 border border-gray-600 focus:border-purple-500 outline-none"
            placeholder="e.g. 299"
            value={data.price}
            onChange={(e) => handleChange("price", e.target.value)}
          />
        </div>

        {/* Image URL */}
        <div className="mb-6">
          <label className="text-gray-400 text-sm mb-1 block">
            Event Image URL{" "}
            <span className="text-gray-500 text-xs">(paste a direct image link, or leave blank for auto)</span>
          </label>
          <input
            className="w-full bg-gray-700 text-white rounded-lg p-3 border border-gray-600 focus:border-purple-500 outline-none"
            placeholder="https://example.com/event-image.jpg"
            value={data.imageUrl}
            onChange={(e) => handleChange("imageUrl", e.target.value)}
          />

          {/* Live image preview */}
          {preview && (
            <div className="mt-3 rounded-xl overflow-hidden h-40 bg-gray-700">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => (e.target.style.display = "none")}
              />
            </div>
          )}
        </div>

        <button
          onClick={create}
          disabled={loading}
          className="w-full bg-purple-600 py-3 rounded-xl text-white font-semibold hover:bg-purple-700 transition disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Event"}
        </button>
      </div>
    </Layout>
  );
}