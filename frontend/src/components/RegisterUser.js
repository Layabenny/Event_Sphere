import { useState } from "react";
import API from "../api";

export default function RegisterUser() {
  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const register = async () => {
    await API.post("/users/register", data);
    alert("User Registered ✅");
  };

  return (
    <div className="card" style={{ maxWidth: "400px", margin: "100px auto" }}>
      <h2>Register</h2>

      <input placeholder="Email"
        onChange={e => setData({ ...data, email: e.target.value })} />

      <input type="password" placeholder="Password"
        onChange={e => setData({ ...data, password: e.target.value })} />

      <button className="primary-btn" onClick={register}>
        Register
      </button>
    </div>
  );
}