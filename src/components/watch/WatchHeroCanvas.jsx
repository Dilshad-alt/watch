"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const WatchScene = dynamic(() => import("./WatchScene"), {
  ssr: false,
});

export default function WatchHeroCanvas() {
  const containerRef = useRef(null);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const section = document.getElementById("watch-section") || container;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setIsHeroVisible(visible);
      },
      { rootMargin: "100px 0px" }
    );
    observer.observe(section);

    const onVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const isActive = isHeroVisible && isTabVisible;

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <WatchScene active={isActive} />
    </div>
  );
}
