"use client";

import { useEffect, useRef, useState } from "react";

const RADIUS = 24;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const buttonRef = useRef(null);
  const circleRef = useRef(null);
  const percentRef = useRef(null);

  useEffect(() => {
    let rafId = null;
    let maxScroll = 0;
    let isVisible = false;

    const measureDocHeight = () => {
      maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const updateProgress = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      const percent = Math.round(ratio * 100);
      const offset = CIRCUMFERENCE * (1 - ratio);

      if (circleRef.current) {
        circleRef.current.style.strokeDashoffset = String(offset);
      }
      if (percentRef.current) {
        percentRef.current.textContent = `${percent}%`;
      }
      if (buttonRef.current) {
        buttonRef.current.setAttribute(
          "aria-label",
          `Scroll to top (${percent}% scrolled)`
        );
        buttonRef.current.title = `Back to top (${percent}%)`;
      }

      const nextVisible = scrollTop > 40;
      if (nextVisible !== isVisible) {
        isVisible = nextVisible;
        setVisible(nextVisible);
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    const onResize = () => {
      measureDocHeight();
      onScroll();
    };

    measureDocHeight();
    updateProgress();

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(document.documentElement);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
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

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      aria-label="Scroll to top (0% scrolled)"
      title="Back to top (0%)"
      className={`group fixed bottom-5 left-5 z-50 flex h-13 w-13 cursor-pointer items-center justify-center rounded-full bg-[#101010]/90 text-[#eeeeeb] shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-all duration-300 hover:scale-105 hover:bg-[#101010] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101010] md:bottom-6 md:left-6 md:h-14 md:w-14 ${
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
          ref={circleRef}
          cx="28"
          cy="28"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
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
        <span
          ref={percentRef}
          className="mt-0.5 text-[9px] font-medium tabular-nums tracking-tight"
        >
          0%
        </span>
      </span>
    </button>
  );
}
