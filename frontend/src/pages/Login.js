import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({});
  const nav = useNavigate();

  const login = async () => {
  try {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    if (result.id) {
      localStorage.setItem("user", JSON.stringify(result));

      // 🔥 ROLE BASED REDIRECT
      if (result.role === "admin") {
        nav("/admin");
      } else {
        nav("/dashboard");
      }

    } else {
      alert(result.message || "Invalid login");
    }

  } catch (err) {
    alert("Server error!");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-xl w-96 shadow-lg">
        <h2 className="text-2xl mb-6 text-center text-purple-500">Login</h2>

        <input
          className="w-full mb-4 p-2 rounded bg-gray-700"
          placeholder="Email"
          onChange={e => setData({...data,email:e.target.value})}
        />

        <input
          type="password"
          className="w-full mb-4 p-2 rounded bg-gray-700"
          placeholder="Password"
          onChange={e => setData({...data,password:e.target.value})}
        />

        <button
          onClick={login}
          className="w-full bg-purple-600 p-2 rounded hover:bg-purple-700">
          Login
        </button>

        <p className="text-sm mt-4 text-gray-400 text-center">
          Don't have account?{" "}
          <Link to="/register" className="text-purple-400">Register</Link>
        </p>
      </div>
    </div>
  );
}