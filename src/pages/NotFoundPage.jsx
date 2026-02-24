import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <div className="mx-auto max-w-xl rounded-[2rem] border border-white/70 bg-white/85 p-8 text-center shadow-card backdrop-blur">
    <h1 className="font-display text-5xl font-bold text-brand-900">404</h1>
    <p className="mt-2 text-sm text-slate-600">Page not found.</p>
    <Link to="/" className="btn-primary mt-5">
      Return Home
    </Link>
  </div>
);

export default NotFoundPage;
