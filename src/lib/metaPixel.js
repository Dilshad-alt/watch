const PRODUCTION_HOSTNAME = "dialdaur.vercel.app";
const META_PIXEL_ID_PATTERN = /^\d{5,20}$/;

const ALLOWED_BUTTON_LOCATIONS = new Set([
  "product_order",
  "floating_whatsapp",
]);

const STANDARD_EVENT_ALLOWLIST = {
  PageView: new Set(),
  ViewContent: new Set(["content_ids", "content_name", "value", "currency"]),
  Contact: new Set(["content_ids", "content_name"]),
};

const CUSTOM_EVENT_ALLOWLIST = {
  WhatsAppClick: new Set(["product_id", "button_location"]),
};

const consentListeners = new Set();
let pendingEvents = [];

function notifyConsentListeners() {
  consentListeners.forEach((listener) => {
    try {
      listener();
    } catch {
      // Ignore subscriber errors so analytics state never breaks UI.
    }
  });
}

/**
 * Reads and validates NEXT_PUBLIC_META_PIXEL_ID from build-time env configuration.
 * Never falls back to a hardcoded Pixel ID.
 */
export function getMetaPixelId() {
  const raw = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  return META_PIXEL_ID_PATTERN.test(trimmed) ? trimmed : null;
}

/**
 * Returns true only on the approved production hostname dialdaur.vercel.app.
 * Blocks localhost, 127.0.0.1, and Vercel preview URLs.
 */
export function isAllowedMetaPixelHost() {
  if (typeof window === "undefined") return false;
  return window.location.hostname === PRODUCTION_HOSTNAME;
}

/**
 * Checks whether marketing consent permits Meta Pixel tracking.
 * Note: This repository currently has no cookie/consent banner UI; if a consent
 * integration or runtime opt-out sets consent to denied/revoked, tracking stops
 * immediately without any fallback bypass.
 */
export function hasMetaPixelConsent() {
  if (typeof window === "undefined") return false;

  if (window.__dialdaurMarketingConsent === false) {
    return false;
  }

  try {
    const stored = window.localStorage.getItem("dialdaur_marketing_consent");
    if (stored === "denied" || stored === "false") {
      return false;
    }
  } catch {
    // Ignore storage access restrictions.
  }

  return true;
}

/**
 * Allows a consent manager or caller to grant or withdraw Meta Pixel consent.
 */
export function setMetaPixelConsent(granted) {
  if (typeof window === "undefined") return;

  const isGranted = Boolean(granted);
  window.__dialdaurMarketingConsent = isGranted;

  try {
    window.localStorage.setItem(
      "dialdaur_marketing_consent",
      isGranted ? "granted" : "denied"
    );
  } catch {
    // Ignore storage access restrictions.
  }

  if (!isGranted) {
    pendingEvents = [];
    try {
      if (typeof window.fbq === "function") {
        window.fbq("consent", "revoke");
      }
    } catch {
      // Ignore Pixel errors during consent revocation.
    }
  } else {
    try {
      if (typeof window.fbq === "function") {
        window.fbq("consent", "grant");
      }
    } catch {
      // Ignore Pixel errors during consent grant.
    }
  }

  notifyConsentListeners();
}

export function subscribeMetaPixelState(listener) {
  consentListeners.add(listener);

  if (typeof window !== "undefined") {
    const onStorage = (event) => {
      if (event.key === "dialdaur_marketing_consent") {
        listener();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      consentListeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  return () => {
    consentListeners.delete(listener);
  };
}

export function canUseMetaPixel() {
  return Boolean(
    getMetaPixelId() && isAllowedMetaPixelHost() && hasMetaPixelConsent()
  );
}

function sanitizePayload(params, allowedKeys) {
  if (!params || typeof params !== "object" || !allowedKeys) {
    return undefined;
  }

  const clean = {};
  for (const key of allowedKeys) {
    if (!Object.prototype.hasOwnProperty.call(params, key)) continue;
    const value = params[key];
    if (value === undefined || value === null || value === "") continue;
    clean[key] = value;
  }

  return Object.keys(clean).length > 0 ? clean : undefined;
}

function dispatchRawPixelCall({ method, eventName, payload }) {
  const pixelId = getMetaPixelId();
  if (!pixelId || !isAllowedMetaPixelHost() || !hasMetaPixelConsent()) {
    return;
  }

  if (typeof window.fbq !== "function") {
    pendingEvents.push({ method, eventName, payload });
    return;
  }

  try {
    if (payload) {
      window.fbq(method, pixelId, eventName, payload);
    } else {
      window.fbq(method, pixelId, eventName);
    }
  } catch {
    // Keep tracking failures silent so links and UI never break.
  }
}

export function flushPendingMetaPixelEvents() {
  if (!canUseMetaPixel()) {
    pendingEvents = [];
    return;
  }

  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    return;
  }

  if (pendingEvents.length === 0) return;

  const queued = pendingEvents;
  pendingEvents = [];

  // Ensure initial PageView precedes any ViewContent queued during mount.
  queued.sort((a, b) => {
    if (a.eventName === "PageView" && b.eventName !== "PageView") return -1;
    if (a.eventName !== "PageView" && b.eventName === "PageView") return 1;
    return 0;
  });

  for (const item of queued) {
    dispatchRawPixelCall(item);
  }
}

export function trackMetaStandardEvent(eventName, params) {
  if (!canUseMetaPixel()) return;

  const allowedKeys = STANDARD_EVENT_ALLOWLIST[eventName];
  if (!allowedKeys) return;

  const payload = sanitizePayload(params, allowedKeys);
  dispatchRawPixelCall({
    method: "trackSingle",
    eventName,
    payload,
  });
}

export function trackMetaCustomEvent(eventName, params) {
  if (!canUseMetaPixel()) return;

  const allowedKeys = CUSTOM_EVENT_ALLOWLIST[eventName];
  if (!allowedKeys) return;

  const payload = sanitizePayload(params, allowedKeys);
  dispatchRawPixelCall({
    method: "trackSingleCustom",
    eventName,
    payload,
  });
}

export function trackMetaPageView() {
  trackMetaStandardEvent("PageView");
}

export function trackMetaViewContent({ id, name, pricePkr }) {
  if (id === undefined || id === null || typeof name !== "string" || !name) {
    return;
  }

  const params = {
    content_ids: [String(id)],
    content_name: name,
  };

  if (typeof pricePkr === "number" && Number.isFinite(pricePkr) && pricePkr > 0) {
    params.value = pricePkr;
    params.currency = "PKR";
  }

  trackMetaStandardEvent("ViewContent", params);
}

export function trackMetaWhatsAppActivation({
  productId,
  productName,
  buttonLocation,
}) {
  if (!ALLOWED_BUTTON_LOCATIONS.has(buttonLocation)) return;

  const contactParams = {};
  const customParams = { button_location: buttonLocation };

  if (productId !== undefined && productId !== null && String(productId)) {
    const normalizedId = String(productId);
    contactParams.content_ids = [normalizedId];
    customParams.product_id = normalizedId;
  }

  if (typeof productName === "string" && productName) {
    contactParams.content_name = productName;
  }

  trackMetaStandardEvent("Contact", contactParams);
  trackMetaCustomEvent("WhatsAppClick", customParams);
}
