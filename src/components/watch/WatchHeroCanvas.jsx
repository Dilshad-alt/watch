"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const WatchScene = dynamic(() => import("./WatchScene"), {
  ssr: false,
});

export default function WatchHeroCanvas() {
  const containerRef = useRef(null);
  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const [isModelReady, setIsModelReady] = useState(false);

  const handleReady = useCallback(() => {
    setIsModelReady(true);
  }, []);

  useEffect(() => {
    if (shouldLoad3D) return undefined;

    let idleId = null;
    let timerId = null;
    let triggered = false;

    const triggerLoad = () => {
      if (triggered) return;
      triggered = true;
      setShouldLoad3D(true);
      cleanup();
    };

    const onInteract = () => {
      triggerLoad();
    };

    const cleanup = () => {
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("wheel", onInteract);
      window.removeEventListener("touchstart", onInteract);
      window.removeEventListener("keydown", onInteract);
      window.removeEventListener("scroll", onInteract);
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
    };

    window.addEventListener("pointerdown", onInteract, { passive: true, once: true });
    window.addEventListener("wheel", onInteract, { passive: true, once: true });
    window.addEventListener("touchstart", onInteract, { passive: true, once: true });
    window.addEventListener("keydown", onInteract, { passive: true, once: true });
    window.addEventListener("scroll", onInteract, { passive: true, once: true });

    // Defer 3D load until idle/post-hydration so initial FCP/LCP and TBT remain minimal.
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(
        () => {
          timerId = window.setTimeout(triggerLoad, 1800);
        },
        { timeout: 2500 }
      );
    } else {
      timerId = window.setTimeout(triggerLoad, 2200);
    }

    return cleanup;
  }, [shouldLoad3D]);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      {/* Lightweight Watch Poster (always paints first, fades out once 3D renders) */}
      <div
        aria-hidden={isModelReady}
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
          isModelReady ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="relative h-[54dvh] w-[62vw] max-w-[340px] sm:h-[58dvh] md:max-w-[380px]">
          <Image
            src="/images/watches/hero-watch-poster.webp"
            alt="DialDaur luxury watch"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 640px) 62vw, 380px"
            className="object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.22)]"
          />
        </div>
      </div>

      {/* Lazy-loaded interactive 3D Watch */}
      {shouldLoad3D && <WatchScene onReady={handleReady} />}
    </div>
  );
}
