import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [data, setData] = useState({ role: "user" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const register = async () => {
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await res.json();

      if (result.error) {
        setMessage(result.error);
      } else {
        setMessage("Registered successfully! Redirecting...");
        setTimeout(() => nav("/login"), 2000);
      }

    } catch (err) {
      setMessage("Server error!");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
      <div className="bg-gray-800/80 backdrop-blur-lg p-8 rounded-2xl w-96 shadow-2xl border border-gray-700">

        <h2 className="text-3xl mb-6 text-center text-purple-400 font-bold">
          Create Account
        </h2>

        {/* NAME */}
        <input
          className="input focus:ring-2 focus:ring-purple-500 transition"
          placeholder="Full Name"
          onChange={e => setData({ ...data, name: e.target.value })}
        />

        {/* EMAIL */}
        <input
          className="input focus:ring-2 focus:ring-purple-500 transition"
          placeholder="Email"
          onChange={e => setData({ ...data, email: e.target.value })}
        />

        {/* PASSWORD */}
        <input
          type="password"
          className="input focus:ring-2 focus:ring-purple-500 transition"
          placeholder="Password"
          onChange={e => setData({ ...data, password: e.target.value })}
        />

        {/* ROLE */}
        <select
          className="input focus:ring-2 focus:ring-purple-500 transition"
          onChange={e => setData({ ...data, role: e.target.value })}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        {/* BUTTON */}
        <button
          onClick={register}
          disabled={loading}
          className={`w-full mt-4 p-2 rounded-lg font-semibold transition ${
            loading
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-700"
          }`}
        >
          {loading ? "Creating..." : "Register"}
        </button>

        {/* MESSAGE */}
        {message && (
          <p className={`text-sm mt-4 text-center ${
            message.includes("success")
              ? "text-green-400"
              : "text-red-400"
          }`}>
            {message}
          </p>
        )}

        {/* LINK */}
        <p className="text-sm mt-4 text-gray-400 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}