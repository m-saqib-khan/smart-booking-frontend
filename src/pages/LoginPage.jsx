import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, register: signup } = useAuth();
  const [isRegisterMode, setIsRegisterMode] = useState(location.pathname === "/register");
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { name: "", email: "", password: "" },
  });

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      if (isRegisterMode) {
        await signup(values);
      } else {
        await login({ email: values.email, password: values.password });
      }
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-luxe backdrop-blur lg:mx-auto lg:max-w-4xl lg:grid-cols-2">
      <section className="relative hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 p-10 text-white lg:block">
        <h2 className="font-display text-4xl font-bold leading-tight">Hospitality, Elevated.</h2>
        <p className="mt-3 text-sm text-blue-100">
          Manage bookings, pay securely, and track every stay from one beautifully designed dashboard.
        </p>
        <div className="mt-8 space-y-3">
          <div className="rounded-xl border border-white/20 bg-white/10 p-4 text-sm">Real-time room availability</div>
          <div className="rounded-xl border border-white/20 bg-white/10 p-4 text-sm">Stripe-backed checkout flow</div>
          <div className="rounded-xl border border-white/20 bg-white/10 p-4 text-sm">Easy booking management</div>
        </div>
      </section>

      <section className="p-6 sm:p-8">
        <h1 className="font-display text-3xl font-bold text-brand-900">{isRegisterMode ? "Create account" : "Welcome back"}</h1>
        <p className="mt-1 text-sm text-slate-500">
          {isRegisterMode ? "Sign up to start booking premium rooms." : "Login to continue your booking journey."}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          {isRegisterMode && (
            <div>
              <label className="mb-1 block text-sm font-semibold">Name</label>
              <input {...register("name", { required: "Name is required", minLength: 2 })} />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
            </div>
          )}

          <div>
            <label className="mb-1 block text-sm font-semibold">Email</label>
            <input
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Enter valid email",
                },
              })}
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">Password</label>
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters",
                },
              })}
            />
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
          </div>

          <button disabled={submitting} className="btn-primary w-full">
            {submitting ? "Please wait..." : isRegisterMode ? "Create Account" : "Login"}
          </button>
        </form>

        <button
          onClick={() => setIsRegisterMode((prev) => !prev)}
          className="mt-4 text-sm font-semibold text-brand-700"
        >
          {isRegisterMode ? "Already have an account? Login" : "New here? Register"}
        </button>

        {!isRegisterMode && (
          <p className="mt-3 text-xs text-slate-500">
            Or use{" "}
            <Link to="/register" className="font-semibold text-brand-700">
              Register page
            </Link>
          </p>
        )}
      </section>
    </div>
  );
};

export default LoginPage;
