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
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const handleReady = useCallback(() => {
    setIsModelReady(true);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const section = document.getElementById("watch-section") || container;

    let visible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        setIsHeroVisible(visible);
      },
      { rootMargin: "80px 0px" }
    );
    observer.observe(section);

    const onVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (shouldLoad3D) {
      return () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", onVisibilityChange);
      };
    }

    let idleId = null;
    let timerId = null;
    let triggered = false;

    const triggerLoad = () => {
      if (triggered || !visible) return;
      triggered = true;
      setShouldLoad3D(true);
      cleanupInteraction();
    };

    const onInteract = () => {
      triggerLoad();
    };

    const cleanupInteraction = () => {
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

    window.addEventListener("pointerdown", onInteract, { passive: true });
    window.addEventListener("wheel", onInteract, { passive: true });
    window.addEventListener("touchstart", onInteract, { passive: true });
    window.addEventListener("keydown", onInteract, { passive: true });
    window.addEventListener("scroll", onInteract, { passive: true });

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

    return () => {
      cleanupInteraction();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [shouldLoad3D]);

  const isActive = isHeroVisible && isTabVisible;

  return (
    <div ref={containerRef} className="relative h-full w-full">
      {/* Lightweight Watch Poster (paints first, fades out once 3D renders) */}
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

      {/* Lazy-loaded interactive 3D Watch (suspends rendering when off-screen) */}
      {shouldLoad3D && <WatchScene active={isActive} onReady={handleReady} />}
    </div>
  );
}
