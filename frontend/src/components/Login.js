import { useState } from "react";
import API from "../api";

export default function Login({ setLoggedIn }) {
  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const login = async () => {
  const res = await API.post("/login", data);

  if (res.data.success) {
    localStorage.setItem("role", res.data.role);
    setLoggedIn(true);
  } else {
    alert("Invalid login");
  }
};

  return (
   <div className="card" style={{ maxWidth: "400px", margin: "100px auto" }}>
  <h2>Login</h2>

  <input
    placeholder="Email"
    onChange={e => setData({ ...data, email: e.target.value })}
  />

  <input
    type="password"
    placeholder="Password"
    onChange={e => setData({ ...data, password: e.target.value })}
  />

  <button className="primary-btn" onClick={login}>
    Login
  </button>
</div>
  );
}