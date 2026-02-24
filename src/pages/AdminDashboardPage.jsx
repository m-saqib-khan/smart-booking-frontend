import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import api from "../api/client";
import Loader from "../components/Loader";
import { currency, formatDate } from "../utils/formatters";

const AdminDashboardPage = () => {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: "",
      description: "",
      pricePerNight: 100,
      maxGuests: 2,
      amenities: "Wi-Fi, Breakfast",
      images: "",
      availability: true,
    },
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [roomRes, bookingRes] = await Promise.all([api.get("/rooms?limit=50"), api.get("/bookings")]);
      setRooms(roomRes.data.rooms || []);
      setBookings(bookingRes.data.bookings || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const createRoom = async (values) => {
    setCreating(true);
    try {
      await api.post("/rooms", {
        ...values,
        pricePerNight: Number(values.pricePerNight),
        maxGuests: Number(values.maxGuests),
        amenities: values.amenities.split(",").map((item) => item.trim()).filter(Boolean),
        images: values.images
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        availability: String(values.availability) === "true",
      });
      toast.success("Room created");
      reset();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create room");
    } finally {
      setCreating(false);
    }
  };

  const removeRoom = async (id) => {
    try {
      await api.delete(`/rooms/${id}`);
      toast.success("Room removed");
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to remove room");
    }
  };

  if (loading) return <Loader text="Loading admin dashboard..." />;

  return (
    <div className="space-y-7">
      <h1 className="section-title">Admin Dashboard</h1>

      <section className="glass-panel p-5">
        <h2 className="font-display text-2xl font-bold text-brand-900">Create Room</h2>
        <form onSubmit={handleSubmit(createRoom)} className="mt-4 grid gap-3 md:grid-cols-2">
          <input placeholder="Title" {...register("title", { required: true })} />
          <input placeholder="Price per night" type="number" {...register("pricePerNight", { required: true })} />
          <input placeholder="Max guests" type="number" {...register("maxGuests", { required: true })} />
          <select {...register("availability")}> 
            <option value="true">Available</option>
            <option value="false">Unavailable</option>
          </select>
          <input className="md:col-span-2" placeholder="Amenities (comma separated)" {...register("amenities")} />
          <input className="md:col-span-2" placeholder="Image URLs (comma separated)" {...register("images")} />
          <textarea
            className="md:col-span-2"
            rows="3"
            placeholder="Description"
            {...register("description", { required: true, minLength: 20 })}
          />
          <button
            disabled={creating}
            className="btn-primary md:col-span-2"
          >
            {creating ? "Creating..." : "Create Room"}
          </button>
        </form>
      </section>

      <section className="glass-panel p-5">
        <h2 className="font-display text-2xl font-bold text-brand-900">Rooms</h2>
        <div className="mt-4 overflow-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2">Title</th>
                <th>Price</th>
                <th>Guests</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => (
                <tr key={room._id} className="border-b border-slate-100">
                  <td className="py-2">{room.title}</td>
                  <td>{currency(room.pricePerNight)}</td>
                  <td>{room.maxGuests}</td>
                  <td>
                    <button onClick={() => removeRoom(room._id)} className="text-xs font-semibold text-red-600">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="glass-panel p-5">
        <h2 className="font-display text-2xl font-bold text-brand-900">Bookings</h2>
        <div className="mt-4 overflow-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2">Guest</th>
                <th>Room</th>
                <th>Dates</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id} className="border-b border-slate-100">
                  <td className="py-2">{booking.user?.name}</td>
                  <td>{booking.room?.title}</td>
                  <td>
                    {formatDate(booking.checkInDate)} - {formatDate(booking.checkOutDate)}
                  </td>
                  <td>{currency(booking.totalPrice)}</td>
                  <td>{booking.paymentStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboardPage;
