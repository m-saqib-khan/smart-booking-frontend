import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const MainLayout = () => (
  <div className="relative min-h-screen overflow-x-hidden">
    <div className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-brand-100/70 blur-3xl" />
    <div className="pointer-events-none absolute -right-28 top-40 h-80 w-80 rounded-full bg-accent-100 blur-3xl" />
    <Navbar />
    <main className="relative mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6">
      <Outlet />
    </main>
  </div>
);

export default MainLayout;
