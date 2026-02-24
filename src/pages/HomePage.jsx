import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";
import Loader from "../components/Loader";
import RoomCard from "../components/RoomCard";

const HomePage = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get("/rooms?limit=3");
        setRooms(data.rooms || []);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 px-7 py-12 text-white shadow-luxe sm:px-10">
        <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-10 left-16 h-36 w-36 rounded-full bg-accent-500/30 blur-2xl" />
        <p className="mb-3 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
          Premium Hospitality
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight sm:text-6xl">
          Stay in beautiful spaces with seamless booking and secure checkout.
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-blue-100 sm:text-base">
          SmartBooking helps guests find elegant rooms faster, while giving property owners a clean management flow.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link to="/rooms" className="btn-accent animate-pulseGlow">
            Explore Rooms
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center rounded-xl border border-white/45 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            View My Bookings
          </Link>
        </div>
        <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
            <p className="font-display text-2xl font-bold">4.9/5</p>
            <p className="text-xs text-blue-100">Average guest rating</p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
            <p className="font-display text-2xl font-bold">24/7</p>
            <p className="text-xs text-blue-100">Support and confirmations</p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
            <p className="font-display text-2xl font-bold">Instant</p>
            <p className="text-xs text-blue-100">Payments with Stripe</p>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="section-title">Featured Rooms</h2>
          <Link
            to="/rooms"
            className="rounded-lg px-2 py-1 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
          >
            View all
          </Link>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <RoomCard key={room._id} room={room} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
