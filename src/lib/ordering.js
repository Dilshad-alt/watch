export const DELIVERY_FEE_PKR = 200;

// Taken off the watch price (not the delivery fee) when paid before delivery.
export const ADVANCE_DISCOUNT_PERCENT = 5;

export const PAYMENT_METHODS = {
  cod: "Cash on Delivery",
  advance: "Online advance payment",
};

// Fallback for orders the website could not save (0346 2973219).
export const ORDER_WHATSAPP_NUMBER = "923462973219";

// Existing DialDaur business WhatsApp number reused from WhatsAppButton.jsx.
const CONFIGURED_WHATSAPP_NUMBER = "923148529226";

/**
 * Normalizes a WhatsApp number to international digits only (e.g. 923148529226).
 * Returns null if the input is empty or does not match an E.164 digit length.
 */
export function normalizeWhatsAppNumber(raw) {
  if (typeof raw !== "string") return null;
  const digits = raw.replace(/\D/g, "");
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : null;
}

/**
 * Normalizes a Pakistani mobile number to 03XXXXXXXXX, or returns null.
 */
export function normalizePakistaniMobile(raw) {
  const match = /^(?:\+?92|0092|0)?(3\d{9})$/.exec(
    String(raw).replace(/[\s()-]/g, "")
  );
  return match ? `0${match[1]}` : null;
}

/**
 * Returns the configured DialDaur WhatsApp number in international digits.
 * Uses NEXT_PUBLIC_WHATSAPP_NUMBER when set, otherwise falls back to the
 * existing configured DialDaur number.
 */
export function getBusinessWhatsAppNumber() {
  const envValue = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  if (envValue !== undefined) {
    return normalizeWhatsAppNumber(envValue);
  }
  return normalizeWhatsAppNumber(CONFIGURED_WHATSAPP_NUMBER);
}

/**
 * Returns true only when a watch has an explicit, confirmed positive PKR price.
 */
export function hasConfirmedPkrPrice(watch) {
  return (
    typeof watch?.pricePkr === "number" &&
    Number.isFinite(watch.pricePkr) &&
    watch.pricePkr > 0
  );
}

/**
 * Formats an integer PKR amount as e.g. "Rs. 1,999".
 */
export function formatPkr(amount) {
  return `Rs. ${Math.round(amount).toLocaleString("en-US")}`;
}

/**
 * Computes the order breakdown for a confirmed PKR unit price, quantity and
 * payment method ("cod" or "advance").
 */
export function calculateOrderBreakdown(unitPrice, quantity, payment = "cod") {
  if (
    typeof unitPrice !== "number" ||
    !Number.isFinite(unitPrice) ||
    unitPrice <= 0
  ) {
    return null;
  }

  const safeQuantity = Math.max(1, Math.floor(Number(quantity) || 1));
  const subtotal = unitPrice * safeQuantity;
  const deliveryFee = DELIVERY_FEE_PKR;
  const discount =
    payment === "advance"
      ? Math.round((subtotal * ADVANCE_DISCOUNT_PERCENT) / 100)
      : 0;
  const total = subtotal - discount + deliveryFee;

  return {
    unitPrice,
    quantity: safeQuantity,
    subtotal,
    discount,
    deliveryFee,
    total,
  };
}

/**
 * Builds the plain-text WhatsApp order message.
 */
export function buildWhatsAppOrderMessage({
  orderId,
  productName,
  color,
  breakdown,
  payment,
  customer,
  productUrl,
}) {
  const isAdvance = payment === "advance";

  return [
    "Salam DialDaur! I’d like to order this watch.",
    "",
    `Order number: ${orderId}`,
    "",
    "*Customer details*",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    ...(customer.otherPhone ? [`Other phone: ${customer.otherPhone}`] : []),
    `Address: ${customer.address}`,
    ...(customer.landmark ? [`Landmark: ${customer.landmark}`] : []),
    ...(customer.mapLocation
      ? [`Map location: ${customer.mapLocation}`]
      : []),
    `City: ${customer.city}`,
    "",
    "*Order*",
    `Product: ${productName}`,
    `Color: ${color}`,
    `Quantity: ${breakdown.quantity}`,
    `Unit price: ${formatPkr(breakdown.unitPrice)}`,
    `Subtotal: ${formatPkr(breakdown.subtotal)}`,
    ...(breakdown.discount > 0
      ? [
          `Advance payment discount (${ADVANCE_DISCOUNT_PERCENT}%): -${formatPkr(breakdown.discount)}`,
        ]
      : []),
    `Delivery charges: ${formatPkr(breakdown.deliveryFee)}`,
    `*Total: ${formatPkr(breakdown.total)}*`,
    `Payment: ${PAYMENT_METHODS[payment]}`,
    `Product link: ${productUrl}`,
    "",
    isAdvance
      ? "Please confirm availability and send me the payment details."
      : "Please confirm availability and a delivery time.",
  ].join("\n");
}

/**
 * Builds a complete https://wa.me/<digits>?text=... URL for direct ordering.
 */
export function buildWhatsAppOrderUrl({ phoneNumber, ...order }) {
  const normalizedPhone = normalizeWhatsAppNumber(phoneNumber);
  if (!normalizedPhone) return null;

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(
    buildWhatsAppOrderMessage(order)
  )}`;
}
