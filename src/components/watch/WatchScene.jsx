"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Loader } from "@react-three/drei";
import { Suspense } from "react";
import WatchModel from "./WatchModel";

export default function WatchScene() {
  return (
    <div className="relative h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.5} />

        <Suspense fallback={null}>
          <Environment preset="studio" resolution={256} />
          <WatchModel />
        </Suspense>
      </Canvas>

      <Loader />
    </div>
  );
}