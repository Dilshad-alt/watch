import { watches } from "@/data/watches";
import {
  calculateOrderBreakdown,
  hasConfirmedPkrPrice,
  normalizePakistaniMobile,
} from "@/lib/ordering";
import { getSiteUrl } from "@/lib/site";

export const maxDuration = 30;

const MAX_BODY_BYTES = 10_000;
const MAX_QUANTITY = 1000;

// Best effort: each server instance keeps its own count. The limit leaves room
// for retries and for customers who share one mobile-network IP address.
const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const recentOrders = new Map();

// The checkout's payment options, as the Google Apps Script names them.
const SHEET_PAYMENT_METHODS = new Map([
  ["cod", "cod"],
  ["advance", "online_advance"],
]);

const fail = (error, status) => Response.json({ ok: false, error }, { status });

function isRateLimited(request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();

  for (const [key, entry] of recentOrders) {
    if (entry.resetAt <= now) recentOrders.delete(key);
  }

  const entry = recentOrders.get(ip) ?? { count: 0, resetAt: now + RATE_WINDOW_MS };
  entry.count += 1;
  recentOrders.set(ip, entry);
  return entry.count > RATE_LIMIT;
}

// Stops reading at the limit, because Content-Length can be missing or wrong.
async function readLimitedText(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request.body ?? []) {
    size += chunk.byteLength;
    if (size > MAX_BODY_BYTES) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

// Removes control characters, and leading characters that would make
// Google Sheets run customer input as a formula.
function cleanText(value, max) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/^[\s=+\-@]+/, "")
    .slice(0, max)
    .trim();
}

// Throws with a reason that is safe to log: no secret, URL or customer details.
async function saveToSheet(order) {
  let response;
  let result;
  try {
    // Apps Script answers through a redirect, which fetch follows.
    response = await fetch(process.env.GOOGLE_APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: process.env.ORDER_SECRET, ...order }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });
    result = await response.json();
  } catch (error) {
    if (error.name === "TimeoutError") throw new Error("Apps Script timed out");
    throw new Error(
      response
        ? `Apps Script did not return JSON (HTTP ${response.status})`
        : "Apps Script could not be reached"
    );
  }

  // Apps Script answers 200 even for its own errors, so check the body too.
  if (!response.ok || result?.success !== true) {
    throw new Error(`Apps Script rejected the order (HTTP ${response.status})`);
  }
  return result;
}

export async function POST(request) {
  // Browsers cannot send JSON here from another website without permission.
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return fail("invalid", 415);
  }

  let body;
  try {
    const raw = await readLimitedText(request);
    if (raw === null) return fail("invalid", 413);
    body = JSON.parse(raw);
  } catch {
    return fail("invalid", 400);
  }

  const text = (name, max) => cleanText(body?.[name], max);
  const phoneText = (name) =>
    typeof body?.[name] === "string" ? body[name].trim() : "";

  // Hidden field that people never see; only bots fill it in.
  if (text("website", 10)) return fail("invalid", 400);

  // Prices come from our own data, never from the browser.
  const watch = watches.find((item) => item.slug === body?.slug);
  const color = watch?.colors.find((item) => item.name === body.color);
  const paymentMethod = SHEET_PAYMENT_METHODS.get(body?.payment);
  const orderId = text("orderId", 20);
  const fullName = text("name", 80);
  const mobileNumber = normalizePakistaniMobile(phoneText("phone"));
  const otherPhoneRaw = phoneText("otherPhone");
  const otherPhoneNumber = otherPhoneRaw
    ? normalizePakistaniMobile(otherPhoneRaw)
    : "";
  const address = text("address", 250);

  if (
    !hasConfirmedPkrPrice(watch) ||
    !color ||
    !paymentMethod ||
    !Number.isInteger(body.quantity) ||
    body.quantity < 1 ||
    body.quantity > MAX_QUANTITY ||
    !/^DD-[A-Z0-9]{8}$/.test(orderId) ||
    !fullName ||
    !mobileNumber ||
    otherPhoneNumber === null ||
    !address
  ) {
    return fail("invalid", 400);
  }

  if (!process.env.GOOGLE_APPS_SCRIPT_URL || !process.env.ORDER_SECRET) {
    console.error(
      "GOOGLE_APPS_SCRIPT_URL or ORDER_SECRET is not set; the order was not saved."
    );
    return fail("unavailable", 503);
  }

  if (isRateLimited(request)) return fail("rate_limited", 429);

  const breakdown = calculateOrderBreakdown(
    watch.pricePkr,
    body.quantity,
    body.payment
  );

  try {
    const result = await saveToSheet({
      orderId,
      fullName,
      mobileNumber,
      otherPhoneNumber,
      address,
      landmark: text("landmark", 120),
      googleMapsLocation: text("mapLocation", 500),
      productName: watch.name,
      productVariant: color.name,
      productImage: `${getSiteUrl()}${color.images[0]}`,
      quantity: breakdown.quantity,
      subtotal: breakdown.subtotal,
      deliveryCharges: breakdown.deliveryFee,
      discount: breakdown.discount,
      totalAmount: breakdown.total,
      paymentMethod,
    });

    // The order is saved, so this is for the store owner, not the customer.
    if (result.emailStatus === "Failed") {
      console.warn(`Order ${orderId} was saved, but its email alert failed.`);
    }
  } catch (error) {
    console.error(`Order ${orderId} was not confirmed as saved: ${error.message}`);
    return fail("unavailable", 502);
  }

  return Response.json({ ok: true, orderId });
}
