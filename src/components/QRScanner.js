// QRScanner.js
// Fixed version — handles camera permission errors, cleanup bugs,
// and the "qr-reader div not found" crash

import { useEffect, useRef, useState } from "react";

export default function QRScanner({ onScanSuccess, onClose }) {
  const scannerRef = useRef(null);
  const [scanResult, setScanResult] = useState(null);
  const [error, setError] = useState(null);
  const [manualInput, setManualInput] = useState("");
  const [mode, setMode] = useState("camera");
  const [libLoaded, setLibLoaded] = useState(false);

  // ── Load html5-qrcode library dynamically
  // This avoids the "Html5QrcodeScanner is not defined" crash
  // that happens when the import fails silently
  useEffect(() => {
    if (window.Html5QrcodeScanner) {
      setLibLoaded(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js";
    script.async = true;
    script.onload = () => setLibLoaded(true);
    script.onerror = () =>
      setError("Could not load QR library. Check your internet connection.");
    document.body.appendChild(script);
    return () => {
      // Don't remove script on cleanup — it might still be needed
    };
  }, []);

  // ── Start scanner once library is loaded and mode is camera
  useEffect(() => {
    if (!libLoaded || mode !== "camera") return;

    // Wait for the div to be in the DOM
    const timer = setTimeout(() => {
      const container = document.getElementById("qr-reader");
      if (!container) {
        setError("Camera container not found. Please refresh.");
        return;
      }

      try {
        const scanner = new window.Html5QrcodeScanner(
          "qr-reader",
          {
            fps: 10,
            qrbox: { width: 230, height: 230 },
            rememberLastUsedCamera: true,
            showTorchButtonIfSupported: true,
          },
          /* verbose= */ false
        );

        scanner.render(
          // ── SUCCESS
          (decodedText) => {
            setScanResult(decodedText);
            // Stop scanner after successful scan
            scanner.clear().catch(() => {});
            if (onScanSuccess) onScanSuccess(decodedText);
          },
          // ── ERROR (fires every frame when no QR found — ignore those)
          (err) => {
            if (
              err &&
              typeof err === "string" &&
              err.includes("No MultiFormat Readers")
            ) {
              return; // normal — no QR in frame yet
            }
            // Real error — camera denied etc.
            if (err && typeof err === "string" && err.includes("NotAllowed")) {
              setError(
                "Camera permission denied. Please allow camera access in your browser settings, or use Manual Entry below."
              );
            }
          }
        );

        scannerRef.current = scanner;
      } catch (e) {
        setError("Could not start camera: " + e.message);
      }
    }, 300);

    // ── Cleanup: stop scanner when component unmounts or mode changes
    return () => {
      clearTimeout(timer);
      if (scannerRef.current) {
        scannerRef.current.clear().catch(() => {});
        scannerRef.current = null;
      }
    };
  }, [libLoaded, mode, onScanSuccess]);

  // ── Manual entry verification
  const handleManualSubmit = () => {
    const val = manualInput.trim();
    if (!val) return;

    try {
      const parsed = JSON.parse(val);
      if (parsed.userId && parsed.eventId) {
        setScanResult(val);
        if (onScanSuccess) onScanSuccess(val);
      } else {
        setError('Invalid format. Expected: {"userId": 1, "eventId": 2}');
      }
    } catch {
      setError('Invalid JSON. Expected: {"userId": 1, "eventId": 2}');
    }
  };

  const resetScanner = () => {
    setScanResult(null);
    setError(null);
    setManualInput("");
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-gray-800 rounded-2xl p-6 w-full max-w-md shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── HEADER ── */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-purple-400">QR Scanner</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-red-400 text-2xl leading-none"
          >
            ✕
          </button>
        </div>

        {/* ── MODE TOGGLE ── */}
        <div className="flex gap-2 mb-5">
          <button
            onClick={() => { resetScanner(); setMode("camera"); }}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
              mode === "camera"
                ? "bg-purple-600 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            📷 Camera Scan
          </button>
          <button
            onClick={() => { resetScanner(); setMode("manual"); }}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
              mode === "manual"
                ? "bg-purple-600 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            ⌨️ Manual Entry
          </button>
        </div>

        {/* ── SUCCESS SCREEN ── */}
        {scanResult ? (
          <div className="text-center py-6">
            <div className="text-green-400 text-5xl mb-3">✅</div>
            <p className="text-green-400 font-semibold text-lg mb-2">
              Ticket Verified!
            </p>
            <div className="bg-gray-900 rounded-lg p-3 mb-4">
              <p className="text-gray-400 text-xs mb-1">Scanned Data</p>
              <p className="text-white text-sm break-all">{scanResult}</p>
            </div>
            <button
              onClick={resetScanner}
              className="bg-purple-600 px-5 py-2 rounded-lg text-sm hover:bg-purple-700 transition"
            >
              Scan Another
            </button>
          </div>

        ) : mode === "camera" ? (
          /* ── CAMERA MODE ── */
          <div>
            {!libLoaded ? (
              <div className="flex items-center justify-center h-48 text-gray-400 text-sm">
                Loading camera library...
              </div>
            ) : (
              <>
                {/* html5-qrcode renders the camera feed into this div */}
                <div
                  id="qr-reader"
                  className="rounded-xl overflow-hidden w-full"
                />
                <p className="text-gray-500 text-xs text-center mt-3">
                  Point your camera at the ticket QR code
                </p>
                <p className="text-gray-600 text-xs text-center mt-1">
                  If camera doesn't open, use Manual Entry instead
                </p>
              </>
            )}
          </div>

        ) : (
          /* ── MANUAL ENTRY MODE ── */
          <div>
            <label className="text-gray-400 text-sm mb-2 block">
              Paste the QR ticket data (JSON)
            </label>
            <textarea
              rows={4}
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
              placeholder='{"userId": 1, "eventId": 3}'
              className="w-full bg-gray-900 text-white rounded-lg p-3 text-sm border border-gray-700 focus:border-purple-500 outline-none resize-none mb-3"
            />
            <button
              onClick={handleManualSubmit}
              className="w-full bg-purple-600 py-2 rounded-lg text-sm font-semibold hover:bg-purple-700 transition"
            >
              Verify Ticket
            </button>
          </div>
        )}

        {/* ── ERROR MESSAGE ── */}
        {error && !scanResult && (
          <div className="mt-4 bg-red-900 bg-opacity-40 border border-red-700 rounded-lg p-3">
            <p className="text-red-400 text-sm text-center">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
}