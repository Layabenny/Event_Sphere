import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // ✅ add this

export default function Register() {
  const [data, setData] = useState({ role: "user" });
  const nav = useNavigate(); // ✅ add this

  const register = async () => {
    await fetch("http://localhost:5000/register", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(data)
});

    alert("Registered!");

    nav("/login"); // ✅ redirect here
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-xl w-96 shadow-lg">
        <h2 className="text-2xl mb-6 text-center text-purple-500">Register</h2>

        <input className="input" placeholder="Name"
          onChange={e => setData({...data,name:e.target.value})} />

        <input className="input" placeholder="Email"
          onChange={e => setData({...data,email:e.target.value})} />

        <input type="password" className="input" placeholder="Password"
          onChange={e => setData({...data,password:e.target.value})} />

        <select className="input"
          onChange={e => setData({...data,role:e.target.value})}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button onClick={register}
          className="w-full bg-purple-600 p-2 rounded hover:bg-purple-700 mt-4">
          Register
        </button>

        <p className="text-sm mt-4 text-gray-400 text-center">
          Already have account?{" "}
          <Link to="/login" className="text-purple-400">Login</Link>
        </p>
      </div>
    </div>
  );
}