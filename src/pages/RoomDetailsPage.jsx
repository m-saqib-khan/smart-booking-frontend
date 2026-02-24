import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import api from "../api/client";
import Loader from "../components/Loader";
import { useAuth } from "../context/AuthContext";
import { currency } from "../utils/formatters";

const RoomDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset } = useForm({ defaultValues: { rating: 5, comment: "" } });

  const fetchRoom = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/rooms/${id}`);
      setRoom(data.room);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoom();
  }, [id]);

  const submitReview = async (values) => {
    if (!isAuthenticated) {
      toast.error("Login to submit review");
      navigate("/login");
      return;
    }

    try {
      await api.post(`/rooms/${id}/reviews`, values);
      toast.success("Review submitted");
      reset({ rating: 5, comment: "" });
      fetchRoom();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to submit review");
    }
  };

  if (loading) return <Loader />;
  if (!room) return <p className="glass-panel p-6">Room not found.</p>;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-3">
        <img
          src={room.images?.[0] || "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"}
          alt={room.title}
          className="h-80 w-full rounded-3xl object-cover shadow-card"
        />
        <div className="grid grid-cols-3 gap-3">
          {(room.images || []).slice(1, 4).map((img) => (
            <img key={img} src={img} alt="Room" className="h-24 w-full rounded-2xl object-cover shadow-sm" />
          ))}
        </div>
      </div>

      <div className="glass-panel space-y-5 p-6 sm:p-7">
        <h1 className="font-display text-4xl font-bold text-brand-900">{room.title}</h1>
        <p className="text-slate-600">{room.description}</p>
        <p className="text-lg font-bold text-brand-700">{currency(room.pricePerNight)} / night</p>
        <p className="text-sm font-medium text-slate-500">Max Guests: {room.maxGuests}</p>

        <div className="flex flex-wrap gap-2">
          {room.amenities?.map((amenity) => (
            <span key={amenity} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              {amenity}
            </span>
          ))}
        </div>

        <button onClick={() => navigate(`/booking/${room._id}`)} className="btn-accent w-full sm:w-auto">
          Book Now
        </button>

        <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-4">
          <h2 className="mb-3 font-display text-2xl font-bold text-brand-900">Guest Reviews</h2>
          <p className="mb-3 text-sm text-slate-600">
            {room.averageRating?.toFixed(1) || "0.0"} / 5 ({room.reviewCount || 0} reviews)
          </p>
          <div className="space-y-2">
            {room.reviews?.slice(0, 4).map((review) => (
              <div key={review._id} className="rounded-xl border border-slate-100 p-3">
                <p className="text-sm font-semibold text-brand-900">{review.user?.name || "Guest"}</p>
                <p className="text-xs text-slate-500">Rating: {review.rating}/5</p>
                <p className="text-sm text-slate-600">{review.comment}</p>
              </div>
            ))}
          </div>
          <form onSubmit={handleSubmit(submitReview)} className="mt-4 space-y-3 border-t border-slate-100 pt-4">
            <select {...register("rating")}>
              <option value="5">5</option>
              <option value="4">4</option>
              <option value="3">3</option>
              <option value="2">2</option>
              <option value="1">1</option>
            </select>
            <textarea rows="3" placeholder="Write a review" {...register("comment")} />
            <button className="btn-primary w-full sm:w-auto">Submit Review</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RoomDetailsPage;
