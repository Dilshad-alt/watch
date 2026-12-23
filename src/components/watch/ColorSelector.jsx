"use client";

import Image from "next/image";

export default function ColorSelector({ colors, selectedIndex, onSelect }) {
  return (
    <div className="mt-8">
      <p className="text-sm">
        <span className="font-semibold uppercase tracking-widest">Color:</span>{" "}
        <span className="opacity-60">{colors[selectedIndex].name}</span>
      </p>

      <div role="group" aria-label="Color" className="mt-4 flex flex-wrap gap-2.5">
        {colors.map((color, index) => (
          <button
            key={color.name}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={color.name}
            aria-pressed={index === selectedIndex}
            title={color.name}
            className={`relative h-14 w-14 overflow-hidden rounded-full border-2 bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101010] ${
              index === selectedIndex
                ? "border-[#101010]"
                : "border-black/10 hover:border-black/40"
            }`}
          >
            <Image
              src={color.images[0]}
              alt=""
              fill
              sizes="56px"
              className="object-contain p-1"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
