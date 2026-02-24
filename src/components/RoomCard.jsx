import { Link } from "react-router-dom";
import { currency } from "../utils/formatters";

const RoomCard = ({ room }) => (
  <article className="group animate-floatIn overflow-hidden rounded-3xl border border-white/80 bg-white/90 shadow-card transition hover:-translate-y-1 hover:shadow-luxe">
    <div className="relative overflow-hidden">
      <img
        src={room.images?.[0] || "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"}
        alt={room.title}
        className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand-700">
        {currency(room.pricePerNight)}/night
      </span>
    </div>
    <div className="space-y-3 p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold text-brand-900">{room.title}</h3>
        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
          {room.maxGuests} guests
        </span>
      </div>
      <p className="line-clamp-2 text-sm text-slate-600">{room.description}</p>
      <Link
        to={`/rooms/${room._id}`}
        className="btn-primary mt-1 w-full"
      >
        View Details
      </Link>
    </div>
  </article>
);

export default RoomCard;
