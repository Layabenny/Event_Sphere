import { useState } from "react";
import API from "../api";

export default function CreateEvent() {
  const [data, setData] = useState({
    name: "",
    date: "",
    location: "",
    category: "",
    description: "",
    price: "",
    capacity: ""
  });

  const submit = async () => {
    try {
      await API.post("/events", data);
      alert("✅ Event Created Successfully");
    } catch (err) {
      alert("❌ Error creating event");
    }
  };

  return (
    <div style={{ marginBottom: "30px" }} className="card">
      <h2>🎯 Create Event</h2>

      <input placeholder="Event Name"
        onChange={e => setData({ ...data, name: e.target.value })} /><br />

      <input type="date"
        onChange={e => setData({ ...data, date: e.target.value })} /><br />

      <input placeholder="Location"
        onChange={e => setData({ ...data, location: e.target.value })} /><br />

      <input placeholder="Category (Tech, Music...)"
        onChange={e => setData({ ...data, category: e.target.value })} /><br />

      <textarea placeholder="Description"
        onChange={e => setData({ ...data, description: e.target.value })} /><br />

      <input placeholder="Ticket Price"
        onChange={e => setData({ ...data, price: e.target.value })} /><br />

      <input placeholder="Capacity"
        onChange={e => setData({ ...data, capacity: e.target.value })} /><br />

      <button onClick={submit}>Create Event</button>
    </div>
  );
}