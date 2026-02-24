import { useEffect, useState } from "react";
import api from "../api/client";
import Loader from "../components/Loader";
import RoomCard from "../components/RoomCard";

const RoomsPage = () => {
  const [rooms, setRooms] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: "", minPrice: "", maxPrice: "", guests: "" });

  const fetchRooms = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 9 });
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });

      const { data } = await api.get(`/rooms?${params.toString()}`);
      setRooms(data.rooms || []);
      setPagination(data.pagination || { page: 1, pages: 1 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms(1);
  }, []);

  const onSearch = (e) => {
    e.preventDefault();
    fetchRooms(1);
  };

  return (
    <div className="space-y-6">
      <h1 className="section-title">Find Your Perfect Room</h1>

      <form onSubmit={onSearch} className="glass-panel grid gap-3 p-5 md:grid-cols-5">
        <input
          placeholder="Search by title"
          value={filters.search}
          onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
        />
        <input
          type="number"
          placeholder="Min price"
          value={filters.minPrice}
          onChange={(e) => setFilters((prev) => ({ ...prev, minPrice: e.target.value }))}
        />
        <input
          type="number"
          placeholder="Max price"
          value={filters.maxPrice}
          onChange={(e) => setFilters((prev) => ({ ...prev, maxPrice: e.target.value }))}
        />
        <input
          type="number"
          placeholder="Guests"
          value={filters.guests}
          onChange={(e) => setFilters((prev) => ({ ...prev, guests: e.target.value }))}
        />
        <button className="btn-primary w-full">Apply Filters</button>
      </form>

      {loading ? (
        <Loader />
      ) : rooms.length ? (
        <>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <RoomCard key={room._id} room={room} />
            ))}
          </div>
          <div className="flex items-center justify-center gap-3">
            <button
              disabled={pagination.page <= 1}
              onClick={() => fetchRooms(pagination.page - 1)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-300"
            >
              Prev
            </button>
            <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
              Page {pagination.page} of {pagination.pages || 1}
            </span>
            <button
              disabled={pagination.page >= pagination.pages}
              onClick={() => fetchRooms(pagination.page + 1)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-300"
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <p className="glass-panel p-6 text-sm text-slate-600">No rooms found.</p>
      )}
    </div>
  );
};

export default RoomsPage;
