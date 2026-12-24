"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { trackOrderSubmitted, trackWhatsAppOrderClick } from "@/lib/analytics";
import { trackMetaWhatsAppActivation } from "@/lib/metaPixel";
import {
  ADVANCE_DISCOUNT_PERCENT,
  ORDER_WHATSAPP_NUMBER,
  PAYMENT_METHODS,
  buildWhatsAppOrderUrl,
  calculateOrderBreakdown,
  formatPkr,
  normalizePakistaniMobile,
} from "@/lib/ordering";

const inputClass =
  "mt-1.5 block w-full rounded-lg border border-black/20 bg-white px-4 py-3 text-base outline-none transition-colors focus:border-[#101010] focus:ring-1 focus:ring-[#101010]";

const PAYMENT_OPTIONS = [
  {
    value: "cod",
    title: PAYMENT_METHODS.cod,
    text: "Pay in cash when your watch arrives.",
  },
  {
    value: "advance",
    title: `${PAYMENT_METHODS.advance} — ${ADVANCE_DISCOUNT_PERCENT}% off`,
    text: "Pay before delivery. Our team will send you the payment details.",
  },
];

const ERROR_MESSAGES = {
  invalid: "Some of your details could not be accepted. Please check them and try again, or",
  rate_limited: "Too many attempts. Please wait a few minutes and try again, or",
  unavailable: "We couldn’t confirm your order. Please try again, or",
};

const ID_CHARACTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function createOrderId() {
  const values = crypto.getRandomValues(new Uint8Array(8));
  return `DD-${Array.from(values, (value) => ID_CHARACTERS[value % 32]).join("")}`;
}

function Field({ label, ...props }) {
  return (
    <label className="block text-sm">
      {label}
      <input type="text" required className={inputClass} {...props} />
    </label>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-black/65">{label}</span>
      <span className="font-medium tabular-nums">{value}</span>
    </div>
  );
}

function OrderComplete({ orderId }) {
  return (
    <section
      role="status"
      className="mx-auto w-full max-w-2xl px-5 pb-28 pt-12 text-center sm:px-8 md:pt-20"
    >
      <div
        aria-hidden="true"
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#101010] text-2xl text-white"
      >
        ✓
      </div>
      <h1 className="mt-8 text-3xl font-light tracking-tight sm:text-5xl">
        Your order is being processed
      </h1>
      <p className="mt-6 leading-relaxed text-black/75">
        Our team will contact you to confirm your order. Your parcel will be
        dispatched in 3 to 4 days.
      </p>
      <p className="mt-6 text-sm">
        Order number: <span className="font-medium">{orderId}</span>
      </p>
      <Link
        href="/#collection"
        className="mt-10 inline-block border border-[#101010] px-8 py-4 text-xs uppercase tracking-[0.2em] transition-colors hover:bg-[#101010] hover:text-white"
      >
        Back to collection
      </Link>
    </section>
  );
}

export default function OrderForm({ watch }) {
  const searchParams = useSearchParams();
  const color = watch.colors[Number(searchParams.get("color"))] ?? watch.colors[0];

  const [payment, setPayment] = useState("cod");
  const [phoneErrors, setPhoneErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState(null);
  const [completedId, setCompletedId] = useState(null);
  const orderIdRef = useRef(null);
  const sendingRef = useRef(false);

  const breakdown = calculateOrderBreakdown(
    watch.pricePkr,
    searchParams.get("qty"),
    payment
  );

  async function handleSubmit(event) {
    event.preventDefault();
    if (sendingRef.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name) => String(data.get(name) ?? "").trim();
    const phone = normalizePakistaniMobile(field("phone"));
    const otherPhone = field("otherPhone")
      ? normalizePakistaniMobile(field("otherPhone"))
      : "";

    if (!phone || otherPhone === null) {
      const message = "Enter a valid mobile number, e.g. 0300 1234567.";
      setPhoneErrors({
        phone: phone ? "" : message,
        otherPhone: otherPhone === null ? message : "",
      });
      form.elements[phone ? "otherPhone" : "phone"].focus();
      return;
    }

    const customer = {
      name: field("name"),
      phone,
      otherPhone,
      address: field("address"),
      landmark: field("landmark"),
      mapLocation: field("mapLocation"),
    };

    // Retrying the same answers reuses the ID, so the sheet saves them once.
    orderIdRef.current ??= createOrderId();
    const orderId = orderIdRef.current;

    sendingRef.current = true;
    setSending(true);
    setFailure(null);

    let result = null;
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...customer,
          orderId,
          slug: watch.slug,
          color: color.name,
          quantity: breakdown.quantity,
          payment,
          website: field("website"),
        }),
      });
      result = await response.json();
    } catch {
      // Offline or interrupted: handled below like any other failure.
    }

    sendingRef.current = false;
    setSending(false);

    if (result?.ok === true) {
      trackOrderSubmitted({
        productSlug: watch.slug,
        quantity: breakdown.quantity,
      });
      setCompletedId(orderId);
      window.scrollTo(0, 0);
      return;
    }

    const url = buildWhatsAppOrderUrl({
      phoneNumber: ORDER_WHATSAPP_NUMBER,
      productName: watch.name,
      color: color.name,
      breakdown,
      payment,
      orderId,
      customer: { ...customer, city: "Karachi" },
      productUrl: `${window.location.origin}/watch/${watch.slug}`,
    });

    setFailure({
      message: ERROR_MESSAGES[result?.error] ?? ERROR_MESSAGES.unavailable,
      whatsappUrl: url,
    });
  }

  function handleWhatsAppClick() {
    trackWhatsAppOrderClick({
      productSlug: watch.slug,
      quantity: breakdown.quantity,
    });
    trackMetaWhatsAppActivation({
      productId: watch.id,
      productName: watch.name,
      buttonLocation: "product_order",
    });
  }

  if (completedId) return <OrderComplete orderId={completedId} />;

  return (
    <form
      onSubmit={handleSubmit}
      // Edited answers are a new order, not a retry of the last one.
      onChange={() => {
        orderIdRef.current = null;
        setFailure(null);
      }}
      className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-24 pt-4 sm:px-8 md:grid-cols-[1.2fr_1fr] md:px-12 md:pt-8 lg:gap-16"
    >
      <div>
        <h1 className="text-3xl font-light tracking-tight sm:text-4xl">
          Complete your order
        </h1>

        <h2 className="mt-8 text-lg font-medium">Delivery details</h2>
        <div className="mt-4 space-y-4">
          <Field label="Full name" name="name" autoComplete="name" maxLength={80} pattern=".*\S.*" />

          {[
            { name: "phone", label: "Mobile number", required: true, autoComplete: "tel" },
            { name: "otherPhone", label: "Other phone number (optional)", required: false },
          ].map((phoneField) => (
            <div key={phoneField.name}>
              <Field
                {...phoneField}
                type="tel"
                maxLength={20}
                placeholder="0300 1234567"
                onChange={() =>
                  setPhoneErrors((errors) => ({ ...errors, [phoneField.name]: "" }))
                }
                aria-invalid={Boolean(phoneErrors[phoneField.name])}
                aria-describedby={`${phoneField.name}-error`}
              />
              <p
                id={`${phoneField.name}-error`}
                role="alert"
                className="mt-1.5 text-sm text-red-700"
              >
                {phoneErrors[phoneField.name]}
              </p>
            </div>
          ))}

          <Field
            label="Complete address"
            name="address"
            autoComplete="street-address"
            maxLength={250}
            pattern=".*\S.*"
            placeholder="House / flat, street, area"
          />
          <Field
            label="Nearby landmark (optional)"
            name="landmark"
            required={false}
            maxLength={120}
          />
          <div>
            <Field
              label="Google Maps location (optional)"
              name="mapLocation"
              required={false}
              maxLength={500}
              placeholder="Paste your Google Maps link"
              aria-describedby="map-help"
            />
            <p id="map-help" className="mt-1.5 text-sm text-black/60">
              We will confirm your location before delivering the parcel.
            </p>
          </div>

          <div hidden>
            <input
              type="text"
              name="website"
              aria-label="Leave this empty"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <p className="text-sm">
            City: <span className="font-medium">Karachi</span>{" "}
            <span className="text-black/60">(we deliver in Karachi only)</span>
          </p>
        </div>

        <fieldset className="mt-10">
          <legend className="text-lg font-medium">Payment</legend>
          <div className="mt-4 space-y-3">
            {PAYMENT_OPTIONS.map((option) => (
              <label
                key={option.value}
                className={`flex cursor-pointer gap-3 rounded-lg border p-4 transition-colors ${
                  payment === option.value
                    ? "border-[#101010] bg-white"
                    : "border-black/20 hover:border-black/50"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={option.value}
                  checked={payment === option.value}
                  onChange={() => setPayment(option.value)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#101010]"
                />
                <span>
                  <span className="block text-sm font-medium">{option.title}</span>
                  <span className="mt-1 block text-sm text-black/65">{option.text}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="h-fit rounded-xl border border-black/15 bg-white/50 p-5 sm:p-6 md:sticky md:top-8">
        <h2 className="text-lg font-medium">Order summary</h2>

        <div className="mt-5 flex items-center gap-4">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-white">
            <Image
              src={color.images[0]}
              alt={`${watch.name} ${color.name}`}
              fill
              sizes="80px"
              className="object-contain p-1"
            />
          </div>
          <div>
            <p className="font-medium">{watch.name}</p>
            <p className="mt-1 text-sm text-black/65">{color.name}</p>
            <p className="mt-1 text-sm text-black/65">Quantity: {breakdown.quantity}</p>
          </div>
        </div>

        <div className="mt-6 space-y-2.5" aria-live="polite">
          <SummaryRow label="Subtotal" value={formatPkr(breakdown.subtotal)} />
          {breakdown.discount > 0 && (
            <SummaryRow
              label={`Advance payment discount (${ADVANCE_DISCOUNT_PERCENT}%)`}
              value={`− ${formatPkr(breakdown.discount)}`}
            />
          )}
          <SummaryRow label="Delivery" value={formatPkr(breakdown.deliveryFee)} />
          <div className="flex items-center justify-between gap-4 border-t border-black/15 pt-4">
            <span className="font-medium">Total</span>
            <span className="text-xl font-medium tabular-nums">
              {formatPkr(breakdown.total)}
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={sending}
          className="mt-6 w-full border border-[#101010] bg-[#101010] px-6 py-5 text-xs uppercase tracking-[0.25em] text-white transition-colors hover:bg-[#262626] disabled:cursor-wait disabled:opacity-60"
        >
          {sending ? "Placing order…" : "Order Complete"}
        </button>

        {failure && (
          <p role="alert" className="mt-4 text-sm leading-relaxed text-red-800">
            {failure.message}{" "}
            <a
              href={failure.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="font-medium underline underline-offset-4"
            >
              send it to us on WhatsApp
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
