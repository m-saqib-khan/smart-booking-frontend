import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DatePicker from "react-datepicker";
import toast from "react-hot-toast";
import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import api from "../api/client";
import Loader from "../components/Loader";
import { calcNights, currency } from "../utils/formatters";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || "");

const CheckoutForm = ({ clientSecret, paymentIntentId, summary }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);

  const handlePay = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (error) {
      toast.error(error.message || "Payment failed");
      setProcessing(false);
      return;
    }

    try {
      await api.post("/bookings", { paymentIntentId });
      toast.success("Booking confirmed");
      navigate("/dashboard");
    } catch (confirmError) {
      toast.error(confirmError.response?.data?.message || "Could not confirm booking");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handlePay} className="glass-panel space-y-4 p-5">
      <h2 className="font-display text-2xl font-bold text-brand-900">Payment</h2>
      <PaymentElement />
      <button
        disabled={!stripe || !elements || processing || !clientSecret}
        className="btn-accent w-full"
      >
        {processing ? "Processing..." : `Pay ${currency(summary.totalPrice)}`}
      </button>
    </form>
  );
};

const BookingPage = () => {
  const { roomId } = useParams();
  const [room, setRoom] = useState(null);
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [guests, setGuests] = useState(1);
  const [loading, setLoading] = useState(true);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentIntentId, setPaymentIntentId] = useState("");
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const { data } = await api.get(`/rooms/${roomId}`);
        setRoom(data.room);
        setGuests(1);
      } finally {
        setLoading(false);
      }
    };

    fetchRoom();
  }, [roomId]);

  const nights = useMemo(() => calcNights(checkInDate, checkOutDate), [checkInDate, checkOutDate]);
  const liveTotal = room ? nights * room.pricePerNight : 0;

  const createIntent = async () => {
    if (!checkInDate || !checkOutDate) {
      toast.error("Select check-in and check-out dates");
      return;
    }

    if (guests > room.maxGuests) {
      toast.error(`This room allows up to ${room.maxGuests} guests`);
      return;
    }

    try {
      const payload = {
        roomId,
        checkInDate: checkInDate.toISOString(),
        checkOutDate: checkOutDate.toISOString(),
        guests,
      };

      const { data } = await api.post("/bookings/create-intent", payload);
      setClientSecret(data.clientSecret);
      setPaymentIntentId(data.paymentIntentId);
      setSummary(data.summary);
      toast.success("Availability confirmed. Complete payment.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to initiate booking");
    }
  };

  if (loading) return <Loader />;
  if (!room) return <p className="glass-panel p-6">Room not found.</p>;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="glass-panel space-y-4 p-6">
        <h1 className="font-display text-3xl font-bold text-brand-900">Book {room.title}</h1>

        <div>
          <label className="mb-1 block text-sm font-medium">Check-in</label>
          <DatePicker
            selected={checkInDate}
            onChange={(date) => setCheckInDate(date)}
            minDate={new Date()}
            className="w-full"
            placeholderText="Select check-in"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Check-out</label>
          <DatePicker
            selected={checkOutDate}
            onChange={(date) => setCheckOutDate(date)}
            minDate={checkInDate || new Date()}
            className="w-full"
            placeholderText="Select check-out"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Guests</label>
          <input type="number" min="1" max={room.maxGuests} value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
        </div>

        <div className="rounded-2xl bg-brand-50 p-4 text-sm text-slate-700">
          <p>Nights: {nights || 0}</p>
          <p>Rate: {currency(room.pricePerNight)} / night</p>
          <p className="mt-2 text-base font-semibold">Live Total: {currency(liveTotal)}</p>
        </div>

        <button onClick={createIntent} className="btn-primary w-full">
          Check Availability & Continue
        </button>
      </section>

      <section className="space-y-4">
        <div className="glass-panel p-6">
          <h2 className="mb-3 font-display text-2xl font-bold text-brand-900">Booking Summary</h2>
          {summary ? (
            <div className="space-y-1 text-sm text-slate-700">
              <p>Room: {summary.roomTitle}</p>
              <p>Nights: {summary.nights}</p>
              <p>Price/Night: {currency(summary.pricePerNight)}</p>
              <p className="text-base font-semibold">Total: {currency(summary.totalPrice)}</p>
            </div>
          ) : (
            <p className="text-sm text-slate-500">Fill dates and click "Check Availability" first.</p>
          )}
        </div>

        {clientSecret && summary && (
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutForm clientSecret={clientSecret} paymentIntentId={paymentIntentId} summary={summary} />
          </Elements>
        )}
      </section>
    </div>
  );
};

export default BookingPage;
