import { useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";
import API from "../api";

export default function QRScanner() {
  const scannerRef = useRef(null);
  const isScanning = useRef(false);

  useEffect(() => {
    const scanner = new Html5Qrcode("reader");
    scannerRef.current = scanner;

    scanner.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: 250 },
      async (decodedText) => {
        try {
          const data = JSON.parse(decodedText);

          const res = await API.post("/verify", {
            registrationId: data.registrationId
          });

          if (res.data.valid)
            alert(`✅ Checked-in: ${res.data.user.name}`);
          else
            alert(res.data.message || "Invalid ❌");

        } catch {
          alert("❌ Invalid QR Code");
        }
      }
    ).then(() => {
      isScanning.current = true; // ✅ mark as running
    });

    return () => {
      if (scannerRef.current && isScanning.current) {
        scannerRef.current.stop()
          .then(() => {
            isScanning.current = false;
          })
          .catch(() => {});
      }
    };
  }, []);

  return <div id="reader" style={{ width: "300px" }} />;
}