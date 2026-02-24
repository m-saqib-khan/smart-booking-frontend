import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navStyle = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-slate-100 hover:text-brand-700"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-white/70 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="font-display text-2xl font-bold tracking-tight text-brand-900">
          SmartBooking
        </Link>

        <nav className="flex items-center gap-2">
          <NavLink to="/rooms" className={navStyle}>
            Rooms
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard" className={navStyle}>
                Dashboard
              </NavLink>
              {isAdmin && (
                <NavLink to="/admin" className={navStyle}>
                  Admin
                </NavLink>
              )}
              <span className="hidden rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600 sm:inline">
                {user?.name}
              </span>
              <button
                onClick={handleLogout}
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className="rounded-xl bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent-700"
            >
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
