import { watches } from "@/data/watches";
import {
  PAYMENT_METHODS,
  calculateOrderBreakdown,
  hasConfirmedPkrPrice,
  normalizePakistaniMobile,
} from "@/lib/ordering";
import { getSiteUrl } from "@/lib/site";

export const maxDuration = 30;

const fail = (error, status) => Response.json({ ok: false, error }, { status });

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return fail("invalid", 400);
  }

  const text = (name, max) =>
    typeof body?.[name] === "string" ? body[name].trim().slice(0, max) : "";

  // Hidden field that people never see; only bots fill it in.
  if (text("website", 10)) return fail("invalid", 400);

  // Prices come from our own data, never from the browser.
  const watch = watches.find((item) => item.slug === body?.slug);
  const color = watch?.colors.find((item) => item.name === body.color);
  const orderId = text("orderId", 20);
  const name = text("name", 80);
  const phone = normalizePakistaniMobile(text("phone", 20));
  const otherPhoneRaw = text("otherPhone", 20);
  const otherPhone = otherPhoneRaw ? normalizePakistaniMobile(otherPhoneRaw) : "";
  const address = text("address", 250);

  if (
    !hasConfirmedPkrPrice(watch) ||
    !color ||
    !Object.hasOwn(PAYMENT_METHODS, body.payment) ||
    !/^DD-[A-Z0-9]{8}$/.test(orderId) ||
    !name ||
    !phone ||
    otherPhone === null ||
    !address
  ) {
    return fail("invalid", 400);
  }

  const webhookUrl = process.env.ORDER_SHEET_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("ORDER_SHEET_WEBHOOK_URL is not set; the order was not saved.");
    return fail("unavailable", 503);
  }

  const breakdown = calculateOrderBreakdown(
    watch.pricePkr,
    body.quantity,
    body.payment
  );

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderId,
        name,
        phone,
        otherPhone,
        address,
        landmark: text("landmark", 120),
        mapLocation: text("mapLocation", 500),
        city: "Karachi",
        product: watch.name,
        color: color.name,
        quantity: breakdown.quantity,
        unitPrice: breakdown.unitPrice,
        discount: breakdown.discount,
        deliveryFee: breakdown.deliveryFee,
        total: breakdown.total,
        payment: PAYMENT_METHODS[body.payment],
        productUrl: `${getSiteUrl()}/watch/${watch.slug}`,
      }),
      signal: AbortSignal.timeout(25_000),
    });

    // Apps Script answers 200 even for its own errors, so check the body too.
    const result = await response.json();
    if (!response.ok || result.ok !== true) throw new Error("Sheet rejected it");
  } catch (error) {
    console.error(`Order ${orderId} was not confirmed as saved: ${error.message}`);
    return fail("unavailable", 502);
  }

  return Response.json({ ok: true });
}
