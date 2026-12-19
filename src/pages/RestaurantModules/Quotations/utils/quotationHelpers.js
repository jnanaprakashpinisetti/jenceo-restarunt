export const formatINR = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(Number(value) || 0);
export const calculatePricing = ({ totalPlates = 0, pricePerPlate = 0, discount = 0 }) => {
  const totalAmount = Math.max(0, Number(totalPlates) || 0) * Math.max(0, Number(pricePerPlate) || 0);
  const safeDiscount = Math.min(Math.max(0, Number(discount) || 0), totalAmount);
  return { totalAmount, discount: safeDiscount, finalAmount: Math.max(0, totalAmount - safeDiscount) };
};
export const localDate = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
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
  if (!form.items?.length) errors.items = "Select at least one food item.";
  if (!(Number(form.pricing?.totalPlates) > 0)) errors.totalPlates = "Total plates must be greater than zero.";
  if (Number(form.pricing?.pricePerPlate) < 0) errors.pricePerPlate = "Price cannot be negative.";
  if (Number(form.pricing?.discount) > Number(form.pricing?.totalAmount)) errors.discount = "Discount cannot exceed the total amount.";
  if (!form.status) errors.status = "Select a status.";
  if (!form.comments?.trim()) errors.comments = "Comments are required.";
  return errors;
};
