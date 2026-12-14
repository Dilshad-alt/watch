"use client";

import { useState } from "react";

export default function ProductDetails({ watch }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex flex-col justify-center">
      <p className="text-xs uppercase tracking-[0.4em] opacity-50">
        Auren / {watch.category}
      </p>

      <h1 className="mt-6 text-4xl font-light tracking-tight md:text-6xl">
        {watch.name}
      </h1>

      <p className="mt-6 text-2xl font-light">
        ${watch.price.toFixed(2)}
      </p>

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
          className="h-full w-12 hover:bg-black/5"
        >
          −
        </button>

        <span className="w-12 text-center">{quantity}</span>

        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setQuantity(quantity + 1)}
          className="h-full w-12 hover:bg-black/5"
        >
          +
        </button>
      </div>

      {/* Cart Button */}
      <button
        type="button"
        disabled
        className="mt-6 w-full border border-[#101010] bg-[#101010] px-8 py-5 text-xs uppercase tracking-[0.3em] text-white disabled:opacity-70"
      >
        Add to Cart
      </button>

      <p className="mt-3 text-xs opacity-50">
        Concept collection • Shopping functionality coming soon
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
            Design
          </p>

          <p className="mt-2 text-sm">Timeless elegance</p>
        </div>
      </div>
    </div>
  );
}