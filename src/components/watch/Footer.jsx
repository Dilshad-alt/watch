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
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const year = useSyncExternalStore(subscribe, getYear, getServerYear);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: "40px 0px" }
    );
    observer.observe(footer);

    const onVisibilityChange = () => {
      setTabVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const isActive = inView && tabVisible;

  return (
    <footer
      ref={footerRef}
      data-inview={inView}
      data-active={isActive}
      className="overflow-hidden bg-[#171b19] text-[#e8e1cf]"
    >
      <div className="mx-auto max-w-[1600px] px-5 pt-10 sm:px-10 md:pt-14 lg:px-14">
        <Link
          href="/"
          prefetch={false}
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
            aria-hidden="true"
            className="relative order-first h-32 min-w-0 md:order-none md:h-44"
          >
            <div className="footer-dial absolute bottom-2 left-1/2 aspect-square w-28 rounded-full border border-[#74766c] bg-[#242824] shadow-[0_12px_24px_#0007,inset_0_0_0_5px_#171b19,inset_0_0_0_6px_#45483f] will-change-transform md:w-36">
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
