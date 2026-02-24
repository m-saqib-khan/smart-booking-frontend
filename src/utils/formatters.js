import { format } from "date-fns";

export const currency = (value) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value || 0);

export const formatDate = (value) => format(new Date(value), "PPP");

export const calcNights = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.ceil((new Date(checkOut) - new Date(checkIn)) / oneDay);
};
