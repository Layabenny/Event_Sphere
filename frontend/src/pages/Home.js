import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-bold text-purple-500 mb-6">
        EventSphere
      </h1>

      <p className="text-gray-400 mb-8">
        Discover and manage events
      </p>

      <div className="space-x-4">
        <Link to="/events"
          className="bg-purple-600 px-6 py-3 rounded-lg hover:bg-purple-700">
          Explore Events
        </Link>

        <Link to="/login"
          className="border border-purple-500 px-6 py-3 rounded-lg hover:bg-purple-600">
          Login
        </Link>
      </div>
    </div>
  );
}