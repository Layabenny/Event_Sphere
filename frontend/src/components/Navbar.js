import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const nav = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    nav("/login");
  };

  return (
    <div className="flex justify-between items-center bg-gray-800 px-6 py-4 shadow">
      <h1 className="text-xl font-bold text-purple-500">EventSphere</h1>

      <div className="flex items-center gap-4">
        <span className="text-gray-400">{user?.role}</span>
        <button
          onClick={logout}
          className="bg-red-500 px-4 py-1 rounded hover:bg-red-600">
          Logout
        </button>
      </div>
    </div>
  );
}