"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

const socialLinks = [
  { label: "Facebook", url: "https://www.facebook.com/dialdaur/" },
  { label: "Instagram", url: "https://www.instagram.com/dialdaur/" },
];

export default function Footer() {
  const footerRef = useRef(null);
  const stageRef = useRef(null);
  const dialRef = useRef(null);
  const pointerOffsetRef = useRef(null);
  const metricsRef = useRef({ limit: 0, radius: 0 });
  const [inView, setInView] = useState(false);
  const year = useSyncExternalStore(subscribe, getYear, getServerYear);

  useEffect(() => {
    const footer = footerRef.current;
    const stage = stageRef.current;
    const dial = dialRef.current;
    if (!footer || !stage || !dial) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMetrics = () => {
      const radius = dial.offsetWidth / 2;
      const limit = Math.max(0, stage.clientWidth / 2 - radius - 16);
      metricsRef.current = { limit, radius };
    };

    updateMetrics();

    const resizeObserver = new ResizeObserver(updateMetrics);
    resizeObserver.observe(stage);
    resizeObserver.observe(dial);

    let isVisible = false;
    let rafId = null;
    let phase = 0;
    let currentX = 0;
    let lastTime = performance.now();

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (now) => {
      if (!isVisible || document.hidden || motionQuery.matches) {
        rafId = null;
        return;
      }

      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      phase += dt * 0.45;

      const { limit, radius } = metricsRef.current;
      if (radius > 0) {
        const autoTarget = Math.sin(phase) * limit * 0.85;
        const targetX =
          pointerOffsetRef.current !== null
            ? Math.max(-limit, Math.min(limit, pointerOffsetRef.current))
            : autoTarget;

        currentX += (targetX - currentX) * Math.min(1, dt * 6);
        const angle = (currentX / radius) * (180 / Math.PI);

        dial.style.setProperty("--dial-x", `${currentX.toFixed(2)}px`);
        dial.style.setProperty("--dial-angle", `${angle.toFixed(2)}deg`);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      setInView(isVisible);
      if (isVisible && !document.hidden && !motionQuery.matches) {
        if (rafId === null) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        syncLoop();
      },
      { rootMargin: "150px 0px" }
    );
    intersectionObserver.observe(footer);

    document.addEventListener("visibilitychange", syncLoop);

    return () => {
      stopLoop();
      document.removeEventListener("visibilitychange", syncLoop);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, []);

  function moveDial(event) {
    const stage = stageRef.current;
    if (!stage || event.pointerType !== "mouse") return;

    const bounds = stage.getBoundingClientRect();
    pointerOffsetRef.current = event.clientX - bounds.left - bounds.width / 2;
  }

  function releaseDial() {
    pointerOffsetRef.current = null;
  }

  return (
    <footer
      ref={footerRef}
      data-inview={inView}
      onPointerMove={moveDial}
      onPointerLeave={releaseDial}
      className="overflow-hidden bg-[#171b19] text-[#e8e1cf]"
    >
      <div className="mx-auto max-w-[1600px] px-5 pt-10 sm:px-10 md:pt-14 lg:px-14">
        <Link
          href="/"
          aria-label="DialDaur home"
          className="block w-fit pb-5 text-[clamp(2.5rem,16vw,14rem)] font-semibold leading-[0.8] tracking-[-0.075em] md:pb-8"
        >
          DIALDAUR
        </Link>

        <div className="grid items-end gap-6 border-y border-[#e8e1cf]/15 py-6 md:grid-cols-[150px_minmax(0,1fr)_150px] md:items-start md:py-8">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:flex-col md:gap-3"
          >
            <Link href="/#collection" prefetch={false} className="hover:underline">
              Collection
            </Link>
            <Link href="/#about" prefetch={false} className="hover:underline">
              About
            </Link>
            <Link href="/blog" className="hover:underline">
              Watch Guides
            </Link>
            <Link href="/policies" className="hover:underline">
              Privacy &amp; Policies
            </Link>
          </nav>

          <div
            ref={stageRef}
            aria-hidden="true"
            className="relative order-first h-32 min-w-0 md:order-none md:h-44"
          >
            <div
              ref={dialRef}
              className="absolute bottom-2 left-1/2 aspect-square w-28 rounded-full border border-[#74766c] bg-[#242824] shadow-[0_12px_24px_#0007,inset_0_0_0_5px_#171b19,inset_0_0_0_6px_#45483f] will-change-transform motion-reduce:transform-none md:w-36"
              style={{
                transform:
                  "translateX(calc(-50% + var(--dial-x, 0px))) rotate(var(--dial-angle, 0deg))",
              }}
            >
              {Array.from({ length: 12 }, (_, index) => (
                <span
                  key={index}
                  className="absolute inset-[10%]"
                  style={{ transform: `rotate(${index * 30}deg)` }}
                >
                  <span
                    className={`absolute left-1/2 top-0 -translate-x-1/2 rounded-sm bg-[#e8e1cf] ${
                      index % 3 === 0 ? "h-3 w-[3px]" : "h-2 w-[2px] opacity-75"
                    }`}
                  />
                </span>
              ))}

              <span className="absolute left-1/2 top-[29%] -translate-x-1/2 text-[7px] font-medium tracking-[0.18em] md:text-[9px]">
                DIALDAUR
              </span>

              <span className="absolute bottom-1/2 left-1/2 h-[25%] w-[3px] origin-bottom -translate-x-1/2 rotate-[-55deg] rounded-full bg-[#e8e1cf]" />
              <span className="absolute bottom-1/2 left-1/2 h-[34%] w-[2px] origin-bottom -translate-x-1/2 rotate-[55deg] rounded-full bg-[#e8e1cf]" />
              <span className="dial-second-hand pointer-events-none absolute inset-0">
                <span className="absolute bottom-1/2 left-1/2 h-[37%] w-[1.5px] origin-bottom -translate-x-1/2 rotate-[148deg] rounded-full bg-[#cf755e]" />
              </span>
              <span className="absolute left-1/2 top-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e8e1cf]" />
            </div>
          </div>

          <nav
            aria-label="Social media"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:flex-col md:items-end md:gap-3"
          >
            {socialLinks.map(({ label, url }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5 text-xs text-[#e8e1cf]/65">
          <p>© {year} DialDaur</p>
          <p>
            3D model credit{" "}
            <a
              href="https://sketchfab.com/3d-models/rolex-datejust-9ad3e4c91e91405d9fc526c8ef496d0e"
              className="underline underline-offset-2"
            >
              Yevhen Artamonov
            </a>
            {" · "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              className="underline underline-offset-2"
            >
              CC BY 4.0
            </a>
            {" · Optimized for web"}
          </p>
        </div>
      </div>
    </footer>
  );
}
