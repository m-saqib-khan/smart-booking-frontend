const Loader = ({ text = "Loading..." }) => (
  <div className="flex min-h-[200px] items-center justify-center">
    <div className="rounded-2xl border border-white/70 bg-white/85 p-6 text-center shadow-card backdrop-blur">
      <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-brand-100 border-t-accent-500" />
      <p className="mt-3 text-sm text-slate-600">{text}</p>
    </div>
  </div>
);

export default Loader;
