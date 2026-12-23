"use client";

import { useState } from "react";
import ProductDetails from "./ProductDetails";
import ProductGallery from "./ProductGallery";

// Holds the selected color so the gallery and the order details stay in sync.
export default function ProductView({ watch }) {
  const [colorIndex, setColorIndex] = useState(0);
  const color = watch.colors[colorIndex];

  return (
    <>
      <ProductGallery
        key={color.name}
        images={color.images}
        name={`${watch.name} ${color.name}`}
      />

      <ProductDetails
        watch={watch}
        colorIndex={colorIndex}
        onColorChange={setColorIndex}
      />
    </>
  );
}
