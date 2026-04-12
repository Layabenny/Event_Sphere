import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // Hide back button on root pages
  const hideBack = ["/", "/login", "/register"].includes(location.pathname);

  return (
    <div className="flex justify-between items-center bg-gray-800 px-6 py-4 shadow">
      <div className="flex items-center gap-4">

        {/* ← BACK BUTTON — shown on all inner pages */}
        {!hideBack && (
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-gray-400 hover:text-purple-400 transition text-sm"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
        )}

        {/* LOGO */}
        <h1
          className="text-xl font-bold text-purple-500 cursor-pointer"
          onClick={() => navigate("/")}
        >
          EventSphere
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {user && (
          <span className="text-gray-400 text-sm capitalize">{user?.role}</span>
        )}
        {user && (
          <button
            onClick={logout}
            className="bg-red-500 px-4 py-1 rounded hover:bg-red-600 text-sm"
          >
            Logout
          </button>
        )}
      </div>
    </div>
  );
}