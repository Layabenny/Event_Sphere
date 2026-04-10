import { useState } from "react";
import API from "../api";

export default function Register() {
  const [form, setForm] = useState({});
  const [qr, setQr] = useState("");

  const handlePayment = () => {
    const options = {
      key: "rzp_test_123456",
      amount: 50000,
      currency: "INR",
      name: "EventSphere",
      handler: async function () {
        const res = await API.post("/register", form);
        setQr(res.data.qr);
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="card">
      <h2>Register</h2>
      <input placeholder="Event ID" onChange={e => setForm({...form, event_id: e.target.value})}/>
      <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})}/>
      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})}/>
      <input placeholder="Number of Tickets"
  onChange={e => setForm({ ...form, tickets: e.target.value })} />
      <button onClick={handlePayment}>Pay & Register</button>

      {qr && <img src={qr} alt="QR" />}
    </div>
  );
}