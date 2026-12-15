"use client";

import { useEffect, useState } from "react";

const RADIUS = 24;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ScrollToTopButton() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      setProgress(ratio * 100);
      setVisible(scrollTop > 40);
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleClick = () => {
    const event = new CustomEvent("dialdaur:scroll-top", { cancelable: true });
    const notHandled = window.dispatchEvent(event);
    if (notHandled) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const roundedPercent = Math.round(progress);
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress / 100);

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Scroll to top (${roundedPercent}% scrolled)`}
      title={`Back to top (${roundedPercent}%)`}
      className={`group fixed bottom-5 left-5 z-50 flex h-13 w-13 cursor-pointer items-center justify-center rounded-full bg-[#101010]/90 text-[#eeeeeb] shadow-[0_10px_28px_rgba(0,0,0,0.28)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-[#101010] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101010] md:bottom-6 md:left-6 md:h-14 md:w-14 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg
        viewBox="0 0 56 56"
        className="absolute inset-0 h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="28"
          cy="28"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="2.5"
        />
        <circle
          cx="28"
          cy="28"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>

      <span className="relative flex flex-col items-center justify-center leading-none">
        <svg
          viewBox="0 0 16 16"
          className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M8 12.5V3.5" />
          <path d="M4 7.5 8 3.5l4 4" />
        </svg>
        <span className="mt-0.5 text-[9px] font-medium tabular-nums tracking-tight">
          {roundedPercent}%
        </span>
      </span>
    </button>
  );
}
