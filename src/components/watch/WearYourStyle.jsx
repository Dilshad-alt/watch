"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const watches = [
  {
    name: "Emerald",
    type: "Chronograph",
    hand: "/images/Image 1.png",
    watch: "/images/image One.png",
  },
  {
    name: "Obsidian",
    type: "Skeleton",
    hand: "/images/Image 2.png",
    watch: "/images/Image Two.png",
  },
  {
    name: "Heritage",
    type: "Chronograph",
    hand: "/images/Image 3.png",
    watch: "/images/Image Three.png",
  },
  {
    name: "Sovereign",
    type: "Signature",
    hand: "/images/Image 4.png",
    watch: "/images/Image Four.png",
  },
  {
    name: "Celestial",
    type: "Classic",
    hand: "/images/Image 5.png",
    watch: "/images/Image five.png",
  },
];

export default function WearYourStyle() {
  const sectionRef = useRef(null);
  const orbitRef = useRef(null);
  const wrapperRefs = useRef([]);
  const cardRefs = useRef([]);
  const lastZIndices = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    let preloaded = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!preloaded && entries.some((entry) => entry.isIntersecting)) {
          preloaded = true;
          watches.forEach((watch) => {
            const image = new window.Image();
            image.src = watch.hand;
          });
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const orbit = orbitRef.current;
      if (!section || !orbit) return undefined;

      const animation = { angle: 0 };
      let activeIndex = -1;

      const metrics = {
        radiusX: 0,
        radiusY: 0,
        centerOffsetY: 0,
      };

      function updateMetrics() {
        const width = orbit.clientWidth;
        const height = orbit.clientHeight;
        const isCompact = width < 640;
        const cardHalfWidth =
          (cardRefs.current[0]?.offsetWidth || (isCompact ? 78 : 145)) / 2;

        metrics.radiusX = Math.min(
          width * 0.34,
          Math.max(56, width / 2 - cardHalfWidth - 10)
        );
        metrics.radiusY = isCompact ? height * 0.27 : height * 0.29;
        metrics.centerOffsetY = isCompact ? -height * 0.04 : 0;
      }

      function updateCards() {
        cardRefs.current.forEach((card, index) => {
          const wrapper = wrapperRefs.current[index];
          if (!card || !wrapper) return;

          const angle =
            animation.angle + (index * Math.PI * 2) / watches.length;

          const x = Math.sin(angle) * metrics.radiusX;
          const y =
            metrics.centerOffsetY - Math.cos(angle) * metrics.radiusY;

          const focus = (Math.cos(angle) + 1) / 2;
          const zIndex = 5 + Math.round(focus * 16);

          if (lastZIndices.current[index] !== zIndex) {
            lastZIndices.current[index] = zIndex;
            wrapper.style.zIndex = String(zIndex);
          }

          const scale = 0.78 + focus * 0.32;
          const opacity = 0.6 + focus * 0.4;

          card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
            1
          )}px, 0) scale(${scale.toFixed(3)})`;
          card.style.opacity = opacity.toFixed(3);
        });

        const index =
          ((Math.round(
            -animation.angle / ((Math.PI * 2) / watches.length)
          ) %
            watches.length) +
            watches.length) %
          watches.length;

        if (index !== activeIndex) {
          activeIndex = index;
          setActive(index);
        }
      }

      updateMetrics();
      updateCards();

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const tween = gsap.to(animation, {
        angle: Math.PI * 2,
        duration: 25,
        ease: "none",
        repeat: -1,
        paused: true,
        onUpdate: updateCards,
      });

      let inView = false;

      const syncPlayState = () => {
        if (!prefersReducedMotion && inView && !document.hidden) {
          tween.play();
        } else {
          tween.pause();
        }
      };

      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting);
          syncPlayState();
        },
        { rootMargin: "150px 0px" }
      );
      intersectionObserver.observe(section);

      const resizeObserver = new ResizeObserver(() => {
        updateMetrics();
        updateCards();
      });
      resizeObserver.observe(orbit);

      document.addEventListener("visibilitychange", syncPlayState);

      return () => {
        document.removeEventListener("visibilitychange", syncPlayState);
        intersectionObserver.disconnect();
        resizeObserver.disconnect();
        tween.kill();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="wear-your-style"
      className="relative overflow-hidden bg-[#eeeeeb] text-[#101010]"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-5 py-16 sm:px-8 sm:py-20 md:px-12 lg:min-h-[780px] lg:grid-cols-[38%_62%] lg:gap-4 lg:py-20 xl:min-h-[840px]">

        {/* Left Content */}
        <div className="relative z-30">
          <p className="flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-black/60">
            <span className="h-px w-10 bg-black/50" />
            The Experience
          </p>

          <h2 className="mt-6 text-4xl font-light leading-[1.05] tracking-tight sm:mt-8 sm:text-5xl md:text-6xl lg:text-7xl">
            Wear Your
            <br />
            <span className="font-serif italic">
              Style.
            </span>
          </h2>

          <p className="mt-6 max-w-sm text-sm leading-7 text-black/60 sm:mt-8 md:text-base">
            Explore our signature timepieces and discover
            how each distinctive design looks on the wrist.
          </p>

          <Link
            href="/#collection"
            className="mt-8 inline-flex items-center gap-8 rounded-md bg-[#101010] px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#333333] sm:mt-10"
          >
            Explore Collection
            <span className="text-lg">→</span>
          </Link>
        </div>

        {/* Animation Stage */}
        <div
          ref={orbitRef}
          style={{ contain: "layout style" }}
          className="relative h-[440px] w-full sm:h-[560px] md:h-[680px] lg:h-[740px] xl:h-[820px]"
        >
          {/* Decorative Background */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#d5d5d0_0%,transparent_70%)]" />

          {/* Stationary Hand */}
          <div className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[62%] w-[52%] max-w-[215px] -translate-x-1/2 sm:h-[70%] sm:w-[54%] sm:max-w-[300px] md:h-[78%] md:w-[56%] md:max-w-[390px] lg:h-[84%] lg:w-[58%] lg:max-w-[460px] xl:h-[88%] xl:max-w-[520px] 2xl:max-w-[560px]">
            {watches.map((watch, index) => (
              <Image
                key={watch.hand}
                src={watch.hand}
                alt={`Wearing ${watch.name}`}
                fill
                sizes="(max-width: 640px) 215px, (max-width: 768px) 300px, (max-width: 1024px) 390px, (max-width: 1280px) 460px, 560px"
                unoptimized
                className={`object-contain object-bottom transition-opacity duration-500 ${
                  active === index
                    ? "opacity-100"
                    : "opacity-0"
                }`}
              />
            ))}
          </div>

          {/* Moving Watch Cards */}
          {watches.map((watch, index) => (
            <div
              key={watch.name}
              ref={(element) => {
                wrapperRefs.current[index] = element;
              }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <div
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                style={{ willChange: "transform, opacity" }}
                className={`w-[78px] rounded-xl border p-1.5 backdrop-blur-sm transition-[background-color,border-color,color,box-shadow] duration-500 sm:w-[112px] sm:rounded-2xl sm:p-2.5 md:w-[145px] md:p-3 ${
                  active === index
                    ? "border-[#94293b] bg-[#6e1624] text-white shadow-[0_16px_36px_rgba(110,22,36,0.38)] ring-2 ring-[#6e1624]/30"
                    : "border-white/70 bg-white/80 text-[#101010] shadow-lg"
                }`}
              >
                {/* Watch Image */}
                <div className="relative h-[82px] sm:h-[130px] md:h-[175px]">
                  <Image
                    src={watch.watch}
                    alt={watch.name}
                    fill
                    sizes="(max-width: 640px) 78px, (max-width: 768px) 112px, 145px"
                    className="object-contain"
                  />
                </div>

                {/* Watch Information */}
                <div className="py-1.5 text-center sm:py-2">
                  <h3 className="text-[9px] font-medium uppercase tracking-wider sm:text-xs md:text-sm">
                    {watch.name}
                  </h3>

                  <p
                    className={`mt-0.5 text-[7px] uppercase tracking-wider transition-colors duration-500 sm:mt-1 sm:text-[9px] md:text-[10px] ${
                      active === index ? "text-white/75" : "text-black/50"
                    }`}
                  >
                    {watch.type}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
