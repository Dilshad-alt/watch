"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ images, name }) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div>
      {/* Main Image */}
      <div className="group relative aspect-square overflow-hidden bg-[#e5e5e1]">
        <Image
          src={images[activeImage]}
          alt={`${name} - View ${activeImage + 1}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain p-4 transition-transform duration-700 group-hover:scale-125 sm:p-8"
        />

        <span className="absolute bottom-4 right-4 text-xs opacity-50 sm:bottom-5 sm:right-5">
          {activeImage + 1} / {images.length}
        </span>
      </div>

      {/* Image Thumbnails */}
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:mt-4 sm:gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={activeImage === index}
              className={`relative aspect-square overflow-hidden border bg-[#e5e5e1] transition-all ${
                activeImage === index
                  ? "border-black opacity-100"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={image}
                alt={`${name} - Thumbnail ${index + 1}`}
                fill
                sizes="120px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}