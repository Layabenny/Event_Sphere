// Home.js — hero section with your EventSphere banner image
import { Link } from "react-router-dom";
import heroBanner from "../assets/hero-banner.png";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900">

      {/* ══════════════════════════════════════
          HERO SECTION — full width banner image
      ══════════════════════════════════════ */}
      <div className="relative w-full h-screen overflow-hidden">

        {/* Background image */}
        <img
          src={heroBanner}
          alt="EventSphere Hero"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Dark overlay so buttons stay readable */}
        <div className="absolute inset-0 bg-black bg-opacity-40" />

        {/* Content on top of image */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">

          {/* Tagline under the logo text already in the image */}
          <p className="text-gray-200 text-lg md:text-xl mb-10 max-w-xl drop-shadow-lg">
            Discover, register and experience events like never before
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/events"
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition shadow-lg shadow-purple-900"
            >
              🎉 Explore Events
            </Link>
            <Link
              to="/register"
              className="bg-white bg-opacity-15 hover:bg-opacity-25 border border-white border-opacity-40 text-white font-semibold px-8 py-4 rounded-xl text-lg transition backdrop-blur-sm"
            >
              Get Started →
            </Link>
          </div>

          {/* Already have account */}
          <p className="mt-6 text-gray-300 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-purple-300 hover:text-purple-200 underline">
              Login here
            </Link>
          </p>
        </div>

        {/* Scroll down hint at bottom */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center z-10">
          <div className="flex flex-col items-center gap-2 text-white text-opacity-60 text-xs">
            <span className="text-gray-300">Scroll to explore</span>
            <span className="animate-bounce text-gray-300 text-lg">↓</span>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          STATS SECTION — below the hero image
      ══════════════════════════════════════ */}
      <div className="bg-gray-800 py-12 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold text-purple-400 mb-2">500+</p>
            <p className="text-gray-400 text-sm">Events Hosted</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-purple-400 mb-2">12K+</p>
            <p className="text-gray-400 text-sm">Tickets Booked</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-purple-400 mb-2">98%</p>
            <p className="text-gray-400 text-sm">Happy Attendees</p>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          FEATURES SECTION
      ══════════════════════════════════════ */}
      <div className="bg-gray-900 py-16 px-6">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Why EventSphere?
        </h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="bg-gray-800 rounded-2xl p-6 text-center hover:bg-gray-750 transition">
            <div className="text-4xl mb-4">🎟️</div>
            <h3 className="text-white font-semibold text-lg mb-2">Easy Ticketing</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Book tickets in seconds. Get a QR code instantly delivered to your dashboard.
            </p>
          </div>
          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <div className="text-4xl mb-4">📷</div>
            <h3 className="text-white font-semibold text-lg mb-2">QR Check-In</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Organisers can scan QR codes at the gate for fast, paperless entry.
            </p>
          </div>
          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <div className="text-4xl mb-4">🌐</div>
            <h3 className="text-white font-semibold text-lg mb-2">Discover Events</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Browse upcoming events by category, date and location all in one place.
            </p>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          BOTTOM CTA
      ══════════════════════════════════════ */}
      <div className="bg-purple-900 bg-opacity-40 py-14 px-6 text-center border-t border-purple-800">
        <h2 className="text-2xl font-bold text-white mb-4">
          Ready to host your event?
        </h2>
        <p className="text-gray-300 text-sm mb-6">
          Create your event in minutes and start selling tickets today.
        </p>
        <Link
          to="/create"
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-xl transition"
        >
          Create an Event →
        </Link>
      </div>

    </div>
  );
}