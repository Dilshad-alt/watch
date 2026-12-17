"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Suspense } from "react";
import WatchModel from "./WatchModel";

export default function WatchScene({ active = true, onReady }) {
  return (
    <div className="relative h-full w-full">
      <Canvas
        frameloop={active ? "demand" : "never"}
        camera={{ position: [0, 0, 6], fov: 40 }}
        dpr={[1, 1.25]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 6, 5]} intensity={1.1} />

        <Suspense fallback={null}>
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#ffffff"
              position={[0, 5, 3]}
              rotation={[Math.PI / 3, 0, 0]}
              scale={[8, 4, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              color="#fff6e6"
              position={[-5, 1, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[6, 4, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.4}
              color="#e8eef5"
              position={[5, -1, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[6, 4, 1]}
            />
            <Lightformer
              form="ring"
              intensity={1.2}
              color="#ffffff"
              position={[0, 0, -5]}
              scale={[6, 6, 1]}
            />
          </Environment>
          <WatchModel active={active} onReady={onReady} />
        </Suspense>
      </Canvas>
    </div>
  );
}
