export const DELIVERY_FEE_PKR = 200;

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
 * Computes the COD order breakdown for a confirmed PKR unit price and quantity.
 */
export function calculateOrderBreakdown(unitPrice, quantity) {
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
  const total = subtotal + deliveryFee;

  return {
    unitPrice,
    quantity: safeQuantity,
    subtotal,
    deliveryFee,
    total,
  };
}

/**
 * Builds the plain-text WhatsApp COD order message.
 */
export function buildWhatsAppOrderMessage({
  productName,
  quantity,
  unitPrice,
  deliveryFee,
  total,
  productUrl,
}) {
  return [
    "Salam DialDaur! I’d like to order this watch.",
    "",
    `Product: ${productName}`,
    `Quantity: ${quantity}`,
    `Unit price: ${formatPkr(unitPrice)}`,
    `Delivery fee (Karachi COD): ${formatPkr(deliveryFee)}`,
    `Total payable on delivery: ${formatPkr(total)}`,
    `Product link: ${productUrl}`,
    "",
    "Please confirm availability and a delivery time.",
  ].join("\n");
}

/**
 * Builds a complete https://wa.me/<digits>?text=... URL for direct ordering.
 */
export function buildWhatsAppOrderUrl({
  phoneNumber,
  productName,
  quantity,
  unitPrice,
  deliveryFee,
  total,
  productUrl,
}) {
  const normalizedPhone = normalizeWhatsAppNumber(phoneNumber);
  if (!normalizedPhone) return null;

  const message = buildWhatsAppOrderMessage({
    productName,
    quantity,
    unitPrice,
    deliveryFee,
    total,
    productUrl,
  });

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}
