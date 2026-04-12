// CheckIn.js  →  src/pages/CheckIn.js
// Organiser opens this on event day to scan/verify attendee tickets

import { useState } from "react";
import Layout from "../components/Layout";
import QRScanner from "../components/QRScanner";

export default function CheckIn() {
  const [showScanner, setShowScanner] = useState(false);
  const [log, setLog] = useState([]); // list of verified tickets
  const [lastResult, setLastResult] = useState(null);

  // Called when QRScanner successfully reads a QR
  const handleScanSuccess = async (rawData) => {
    setShowScanner(false);

    try {
      // Verify the QR data with your backend
      const res = await fetch("http://localhost:5000/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ qrData: rawData }),
      });
      const result = await res.json();

      const parsed = JSON.parse(rawData);
      const entry = {
        userId: parsed.userId,
        eventId: parsed.eventId,
        time: new Date().toLocaleTimeString(),
        valid: result.valid,
      };

      setLastResult(entry);
      setLog((prev) => [entry, ...prev]); // newest first
    } catch {
      setLastResult({ valid: false, error: "Could not verify ticket." });
    }
  };

  return (
    <Layout>
      <h2 className="text-3xl font-bold text-purple-400 mb-2">Check-In</h2>
      <p className="text-gray-400 text-sm mb-8">
        Scan attendee QR codes to mark them as checked in.
      </p>

      {/* ── SCAN BUTTON ── */}
      <button
        onClick={() => { setShowScanner(true); setLastResult(null); }}
        className="bg-purple-600 px-8 py-4 rounded-2xl text-white text-lg font-semibold hover:bg-purple-700 transition mb-8 flex items-center gap-3"
      >
        <span className="text-2xl">📷</span> Scan QR Code
      </button>

      {/* ── LAST SCAN RESULT ── */}
      {lastResult && (
        <div
          className={`rounded-2xl p-5 mb-8 border ${
            lastResult.valid
              ? "bg-green-900 bg-opacity-30 border-green-700"
              : "bg-red-900 bg-opacity-30 border-red-700"
          }`}
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">{lastResult.valid ? "✅" : "❌"}</span>
            <div>
              <p className={`font-bold text-lg ${lastResult.valid ? "text-green-400" : "text-red-400"}`}>
                {lastResult.valid ? "Valid Ticket — Checked In!" : "Invalid Ticket"}
              </p>
              {lastResult.valid && (
                <p className="text-gray-400 text-sm">
                  User ID: {lastResult.userId} · Event ID: {lastResult.eventId} · {lastResult.time}
                </p>
              )}
              {lastResult.error && (
                <p className="text-red-400 text-sm">{lastResult.error}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── CHECK-IN LOG ── */}
      {log.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Check-In Log ({log.length})
          </h3>
          <div className="bg-gray-800 rounded-2xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left p-4 text-gray-400 font-medium">User ID</th>
                  <th className="text-left p-4 text-gray-400 font-medium">Event ID</th>
                  <th className="text-left p-4 text-gray-400 font-medium">Time</th>
                  <th className="text-left p-4 text-gray-400 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {log.map((entry, i) => (
                  <tr key={i} className="border-b border-gray-700 last:border-0">
                    <td className="p-4 text-white">{entry.userId}</td>
                    <td className="p-4 text-white">{entry.eventId}</td>
                    <td className="p-4 text-gray-400">{entry.time}</td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          entry.valid
                            ? "bg-green-800 text-green-300"
                            : "bg-red-800 text-red-300"
                        }`}
                      >
                        {entry.valid ? "Valid" : "Invalid"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── QR SCANNER MODAL ── */}
      {showScanner && (
        <QRScanner
          onScanSuccess={handleScanSuccess}
          onClose={() => setShowScanner(false)}
        />
      )}
    </Layout>
  );
}