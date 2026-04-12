export default function Ticket() {
  const qr = localStorage.getItem("qr");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white">
      <h2 className="text-3xl text-purple-500 mb-6">Your Ticket 🎟</h2>

      {qr && <img src={qr} alt="QR Code" className="w-64" />}

      <p className="mt-4 text-gray-400">
        Show this QR at entry
      </p>
    </div>
  );
}