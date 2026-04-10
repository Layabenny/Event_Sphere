import { useState } from "react";
import Login from "./components/Login";
import CreateEvent from "./components/CreateEvent";
import Events from "./components/Events";
import Register from "./components/Register";
import QRScanner from "./components/QRScanner";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("events");
  const role = localStorage.getItem("role");

{page === "create" && role === "admin" && <CreateEvent />}

  if (!loggedIn) return <Login setLoggedIn={setLoggedIn} />;

  return (
    <div>
      <div className="navbar">
        <h1>🎯 EventSphere</h1>
        <div className="nav-buttons">
          <button onClick={() => setPage("events")}>Events</button>
          <button onClick={() => setPage("create")}>Create</button>
          <button onClick={() => setPage("register")}>Register</button>
          <button onClick={() => setPage("scan")}>Scan QR</button>
        </div>
      </div>

      <div className="container">
        {page === "events" && <Events />}
        {page === "create" && <CreateEvent />}
        {page === "register" && <Register />}
        {page === "scan" && <QRScanner />}
      </div>
    </div>
  );
}

export default App;