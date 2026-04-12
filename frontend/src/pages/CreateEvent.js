import { useState } from "react";

export default function CreateEvent() {
  const [data, setData] = useState({});

  const create = async () => {
    await fetch("http://localhost:5000/create-event", {
      method: "POST",
      body: JSON.stringify(data)
    });
    alert("Event Created");
  };

  return (
    <div>
      <h2>Create Event</h2>

      <input placeholder="Event Name"
        onChange={e => setData({...data, name: e.target.value})} />

      <input placeholder="Date"
        onChange={e => setData({...data, date: e.target.value})} />

      <input placeholder="Venue"
        onChange={e => setData({...data, venue: e.target.value})} />

      <input placeholder="Price"
        onChange={e => setData({...data, price: e.target.value})} />

      <button onClick={create}>Create</button>
    </div>
  );
}