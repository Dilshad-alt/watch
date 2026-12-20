"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { trackWhatsAppOrderClick } from "@/lib/analytics";
import {
  canUseMetaPixel,
  subscribeMetaPixelState,
  trackMetaViewContent,
  trackMetaWhatsAppActivation,
} from "@/lib/metaPixel";
import {
  DELIVERY_FEE_PKR,
  buildWhatsAppOrderUrl,
  calculateOrderBreakdown,
  formatPkr,
  getBusinessWhatsAppNumber,
  hasConfirmedPkrPrice,
} from "@/lib/ordering";
import { getSiteUrl } from "@/lib/site";

const subscribe = () => () => {};

export default function ProductDetails({ watch }) {
  const [quantity, setQuantity] = useState(1);

  const productUrl = useSyncExternalStore(
    subscribe,
    () => window.location.href,
    () => `${getSiteUrl()}/watch/${watch.slug}`
  );

  const hasPrice = hasConfirmedPkrPrice(watch);
  const confirmedPrice = hasPrice ? watch.pricePkr : null;
  const pixelEnabled = useSyncExternalStore(
    subscribeMetaPixelState,
    canUseMetaPixel,
    () => false
  );
  const trackedWatchIdRef = useRef(null);

  useEffect(() => {
    if (!pixelEnabled) {
      trackedWatchIdRef.current = null;
      return;
    }

    if (trackedWatchIdRef.current === watch.id) {
      return;
    }

    trackedWatchIdRef.current = watch.id;
    trackMetaViewContent({
      id: watch.id,
      name: watch.name,
      pricePkr: confirmedPrice,
    });
  }, [pixelEnabled, watch.id, watch.name, confirmedPrice]);

  const phoneNumber = getBusinessWhatsAppNumber();
  const breakdown = hasPrice
    ? calculateOrderBreakdown(watch.pricePkr, quantity)
    : null;

  const whatsappUrl =
    breakdown && phoneNumber
      ? buildWhatsAppOrderUrl({
          phoneNumber,
          productName: watch.name,
          quantity: breakdown.quantity,
          unitPrice: breakdown.unitPrice,
          deliveryFee: breakdown.deliveryFee,
          total: breakdown.total,
          productUrl,
        })
      : null;

  let unavailableReason = null;
  if (!phoneNumber && !hasPrice) {
    unavailableReason =
      "WhatsApp ordering is currently unavailable because this watch’s confirmed PKR price and business WhatsApp number are not configured.";
  } else if (!hasPrice) {
    unavailableReason =
      "WhatsApp ordering is currently unavailable until the confirmed PKR price for this watch is added.";
  } else if (!phoneNumber) {
    unavailableReason =
      "WhatsApp ordering is currently unavailable because the business WhatsApp number is not configured.";
  }

  return (
    <div className="flex flex-col justify-center">
      <p className="text-xs uppercase tracking-[0.4em] opacity-50">
        DialDaur / {watch.category}
      </p>

      <h1 className="mt-5 text-3xl font-light tracking-tight sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl">
        {watch.name}
      </h1>

      <div className="mt-4 sm:mt-6">
        {hasPrice ? (
          <p className="text-xl font-light sm:text-2xl">
            {formatPkr(watch.pricePkr)}
          </p>
        ) : (
          <p className="inline-flex items-center rounded-full border border-amber-900/20 bg-amber-950/5 px-3 py-1 text-xs font-medium uppercase tracking-widest text-amber-950/85">
            PKR price pending confirmation
          </p>
        )}
      </div>

      <div className="my-8 h-px bg-black/15" />

      <p className="text-base leading-relaxed opacity-70">
        {watch.description}
      </p>

      {/* Quantity */}
      <p className="mb-3 mt-10 text-xs uppercase tracking-widest">
        Quantity
      </p>

      <div className="flex h-12 w-fit items-center border border-black/20">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="h-full w-12 transition-colors hover:bg-black/5"
        >
          −
        </button>

        <span className="w-12 text-center tabular-nums">{quantity}</span>

        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setQuantity(quantity + 1)}
          className="h-full w-12 transition-colors hover:bg-black/5"
        >
          +
        </button>
      </div>

      {/* Order Breakdown & WhatsApp Action */}
      <div className="mt-6 border border-black/15 bg-white/35 p-4 sm:p-5">
        <div className="space-y-2.5 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-black/65">
              {hasPrice
                ? `${formatPkr(watch.pricePkr)} × ${quantity}`
                : `Unit price × ${quantity}`}
            </span>
            <span className="font-medium tabular-nums">
              {breakdown ? formatPkr(breakdown.subtotal) : "PKR price pending"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-black/65">Delivery (per order)</span>
            <span className="font-medium tabular-nums">
              {formatPkr(DELIVERY_FEE_PKR)}
            </span>
          </div>

          <div className="border-t border-black/15 pt-2.5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-widest text-black/70">
                Total payable on delivery
              </span>
              <span className="text-base font-medium tabular-nums sm:text-lg">
                {breakdown ? formatPkr(breakdown.total) : "Pending price"}
              </span>
            </div>
          </div>
        </div>

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackWhatsAppOrderClick({
                productSlug: watch.slug,
                quantity: breakdown.quantity,
              });
              trackMetaWhatsAppActivation({
                productId: watch.id,
                productName: watch.name,
                buttonLocation: "product_order",
              });
            }}
            className="mt-5 flex w-full items-center justify-center border border-[#101010] bg-[#101010] px-8 py-5 text-center text-xs uppercase tracking-[0.3em] text-white transition-colors hover:bg-[#262626]"
          >
            Order on WhatsApp
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="mt-5 w-full cursor-not-allowed border border-[#101010] bg-[#101010] px-8 py-5 text-xs uppercase tracking-[0.3em] text-white disabled:opacity-50"
          >
            Order on WhatsApp
          </button>
        )}

        {unavailableReason && (
          <p
            role="status"
            className="mt-3 text-xs leading-relaxed text-amber-950/85"
          >
            {unavailableReason}
          </p>
        )}
      </div>

      <p className="mt-3 text-xs font-medium opacity-75">
        Cash on Delivery · Karachi only
      </p>

      <p className="mt-1.5 text-xs leading-relaxed opacity-60">
        Send your message on WhatsApp to confirm availability and schedule
        delivery.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4 border-t border-black/15 pt-6">
        <div>
          <p className="text-[10px] uppercase tracking-widest opacity-50">
            Collection
          </p>

          <p className="mt-2 text-sm">{watch.category}</p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-widest opacity-50">
            Payment
          </p>

          <p className="mt-2 text-sm">Cash on Delivery</p>
        </div>
      </div>

      {watch.fitGuide && (
        <div className="mt-6 border-t border-black/15 pt-6">
          <p className="text-[10px] uppercase tracking-widest opacity-50">
            {watch.fitGuide.label}
          </p>

          <Link
            href={watch.fitGuide.href}
            className="mt-2 inline-block text-sm underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            {watch.fitGuide.text}
          </Link>
        </div>
      )}
    </div>
  );
}
