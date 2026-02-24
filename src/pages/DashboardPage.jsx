import { useEffect, useState } from "react";
import api from "../api/client";
import Loader from "../components/Loader";
import { currency, formatDate } from "../utils/formatters";

const DashboardPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await api.get("/bookings/my-bookings");
        setBookings(data.bookings || []);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  if (loading) return <Loader text="Loading your bookings..." />;

  return (
    <div className="space-y-4">
      <h1 className="section-title">My Bookings</h1>
      {bookings.length ? (
        <div className="space-y-3">
          {bookings.map((booking) => (
            <div key={booking._id} className="glass-panel p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-brand-900">{booking.room?.title}</h2>
                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  {booking.paymentStatus.toUpperCase()}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {formatDate(booking.checkInDate)} - {formatDate(booking.checkOutDate)}
              </p>
              <p className="mt-1 text-sm text-slate-600">Status: {booking.bookingStatus}</p>
              <p className="mt-1 text-base font-semibold">{currency(booking.totalPrice)}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="glass-panel p-6 text-sm text-slate-600">No bookings yet.</p>
      )}
    </div>
  );
};

export default DashboardPage;
