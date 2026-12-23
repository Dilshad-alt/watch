export const GTM_CONTAINER_ID = "GTM-PR2QG3SG";
export const GA_MEASUREMENT_ID = "G-LVDFJMW7X5";

/**
 * Sends a GA4 event through the loaded Google Tag (GTM-PR2QG3SG -> G-LVDFJMW7X5).
 * Ensures gtag/dataLayer calls work even if invoked before script hydration completes.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined" || !eventName) return;

  window.dataLayer = window.dataLayer || [];

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
    return;
  }

  // Push an Arguments object matching gtag()'s native queue format.
  (function pushToDataLayer() {
    window.dataLayer.push(arguments);
  })("event", eventName, params);
}

/**
 * Tracks an order that was saved from the order form, without any PII.
 */
export function trackOrderSubmitted({ productSlug, quantity }) {
  trackEvent("order_submitted", { product_slug: productSlug, quantity });
}

/**
 * Tracks an order-form tap on the WhatsApp fallback link without sending any PII,
 * phone numbers, WhatsApp message text, or purchase events.
 */
export function trackWhatsAppOrderClick({ productSlug, quantity }) {
  if (typeof productSlug !== "string" || !productSlug) return;

  const safeQuantity = Math.max(1, Math.floor(Number(quantity) || 1));

  trackEvent("whatsapp_order_click", {
    product_slug: productSlug,
    quantity: safeQuantity,
  });
}

/**
 * Tracks a floating WhatsApp chat button tap separately from product orders.
 */
export function trackWhatsAppChatClick() {
  trackEvent("whatsapp_chat_click");
}
