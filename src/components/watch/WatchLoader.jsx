"use client";

import { Html, useProgress } from "@react-three/drei";

export default function WatchLoader() {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="flex w-[240px] flex-col items-center text-[#101010]">
        <h2 className="text-3xl font-light tracking-[0.4em]">
          DialDaur
        </h2>

        <div className="mt-8 h-[2px] w-full bg-black/10">
          <div
            className="h-full bg-black transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-4 text-[10px] tracking-[0.3em]">
          LOADING {Math.round(progress)}%
        </p>
      </div>
    </Html>
  );
}