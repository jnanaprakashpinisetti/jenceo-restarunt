export const formatINR = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(value) || 0);

export const calculatePricing = ({
  totalPlates = 0,
  pricePerPlate = 0,
  discount = 0,
  transportCharges = 0,
  otherCharges = 0,
  advancePayment = 0,
}) => {
  const totalAmount = Math.max(0, Number(totalPlates) || 0) * Math.max(0, Number(pricePerPlate) || 0);
  const safeDiscount = Math.min(Math.max(0, Number(discount) || 0), totalAmount + (Number(transportCharges) || 0) + (Number(otherCharges) || 0));
  const transport = Math.max(0, Number(transportCharges) || 0);
  const other = Math.max(0, Number(otherCharges) || 0);
  const finalAmount = Math.max(0, totalAmount + transport + other - safeDiscount);
  const advance = Math.max(0, Number(advancePayment) || 0);
  return { totalAmount, discount: safeDiscount, transportCharges: transport, otherCharges: other, advancePayment: advance, finalAmount, balance: Math.max(0, finalAmount - advance) };
};

export const localDate = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
export const formatDisplayDate = (value) => {
  if (!value) return "—";
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  const parts = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).formatToParts(date);
  const part = (type) => parts.find((entry) => entry.type === type)?.value || "";
  return `${part("day")}-${part("month")}-${part("year")}`;
};
export const getReminderStatus = (reminder) => {
  if (!reminder?.date) return "No Reminder";
  if (reminder.completed) return "Completed";
  const today = localDate();
  return reminder.date < today ? "Overdue" : reminder.date === today ? "Due Today" : "Upcoming";
};
export const validateQuotation = (form) => {
  const errors = {};
  if (!form.customer?.name?.trim()) errors.name = "Customer name is required.";
  if (!/^[6-9]\d{9}$/.test(String(form.customer?.mobile || "").replace(/\D/g, ""))) errors.mobile = "Enter a valid 10-digit Indian mobile number.";
  if (!form.customer?.location?.trim()) errors.location = "Location is required.";
  if (!form.event?.date) errors.eventDate = "Event date is required.";
  else {
    const bounds = getEventDateBounds();
    if (form.event.date < bounds.min || form.event.date > bounds.max) {
      errors.eventDate = "Choose an event date from 7 days ago through 1 year and 10 days ahead.";
    }
  }
  if (!form.items?.length) errors.items = "Select at least one food item.";
  if (!(Number(form.pricing?.totalPlates) > 0)) errors.totalPlates = "Total plates must be greater than zero.";
  if (Number(form.pricing?.pricePerPlate) < 0) errors.pricePerPlate = "Price cannot be negative.";
  if (Number(form.pricing?.discount) > Number(form.pricing?.totalAmount) + Number(form.pricing?.transportCharges || 0) + Number(form.pricing?.otherCharges || 0)) errors.discount = "Discount exceeds the amount.";
  if (!form.status) errors.status = "Select a status.";
  return errors;
};

export const getEventDateBounds = (today = new Date()) => {
  const min = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  min.setDate(min.getDate() - 7);
  const max = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());
  max.setDate(max.getDate() + 10);
  return { min: localDate(min), max: localDate(max) };
};
