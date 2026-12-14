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
  const [active, setActive] = useState(0);

  useEffect(() => {
    watches.forEach((watch) => {
      const image = new window.Image();
      image.src = watch.hand;
    });
  }, []);

  useGSAP(
    () => {
      const orbit = orbitRef.current;
      const animation = { angle: 0 };

      let activeIndex = -1;

      function updateCards() {
        const width = orbit.clientWidth;
        const height = orbit.clientHeight;

        const radiusX = width * 0.34;
        const radiusY = height * 0.29;

        cardRefs.current.forEach((card, index) => {
          const wrapper = wrapperRefs.current[index];
          if (!card || !wrapper) return;

          const angle =
            animation.angle +
            (index * Math.PI * 2) / watches.length;

          const x = Math.sin(angle) * radiusX;
          const y = -Math.cos(angle) * radiusY;

          const focus = (Math.cos(angle) + 1) / 2;

          // Keep upper/active cards above the hand (z-10) and lower-orbit cards behind the wrist.
          gsap.set(wrapper, {
            zIndex: 5 + Math.round(focus * 16),
          });

          gsap.set(card, {
            x,
            y,
            scale: 0.78 + focus * 0.32,
            opacity: 0.6 + focus * 0.4,
          });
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

      updateCards();

      gsap.to(animation, {
        angle: Math.PI * 2,
        duration: 25,
        ease: "none",
        repeat: -1,
        onUpdate: updateCards,
      });

      const observer = new ResizeObserver(updateCards);
      observer.observe(orbit);

      return () => observer.disconnect();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="wear-your-style"
      className="relative overflow-hidden bg-[#eeeeeb] text-[#101010]"
    >
      <div className="mx-auto grid min-h-[850px] max-w-[1600px] items-center lg:grid-cols-[30%_70%]">

        {/* Left Content */}
        <div className="relative z-30 px-8 py-20 lg:px-12">
          <p className="flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-black/60">
            <span className="h-px w-10 bg-black/50" />
            The Experience
          </p>

          <h2 className="mt-8 text-5xl font-light leading-[1.05] tracking-tight md:text-7xl">
            Wear Your
            <br />
            <span className="font-serif italic">
              Style.
            </span>
          </h2>

          <p className="mt-8 max-w-sm text-sm leading-7 text-black/60 md:text-base">
            Explore our signature timepieces and discover
            how each distinctive design looks on the wrist.
          </p>

          <Link
            href="/#collection"
            className="mt-10 inline-flex items-center gap-8 rounded-md bg-[#101010] px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#333333]"
          >
            Explore Collection
            <span className="text-lg">→</span>
          </Link>
        </div>

        {/* Animation Stage */}
        <div
          ref={orbitRef}
          className="relative h-[540px] w-full md:h-[750px] lg:h-[850px]"
        >
          {/* Decorative Background */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#d5d5d0_0%,transparent_70%)]" />

          {/* Stationary Hand */}
          <div className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[92%] w-[65%] max-w-[500px] -translate-x-1/2">
            {watches.map((watch, index) => (
              <Image
                key={watch.hand}
                src={watch.hand}
                alt={`Wearing ${watch.name}`}
                fill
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
                className={`w-[92px] rounded-2xl border p-2 shadow-lg backdrop-blur-xl transition-colors duration-500 md:w-[145px] md:p-3 ${
                  active === index
                    ? "border-white bg-white/90"
                    : "border-white/60 bg-white/55"
                }`}
              >
                {/* Watch Image */}
                <div className="relative h-[110px] md:h-[175px]">
                  <Image
                    src={watch.watch}
                    alt={watch.name}
                    fill
                    sizes="145px"
                    className="object-contain"
                  />
                </div>

                {/* Watch Information */}
                <div className="py-2 text-center">
                  <h3 className="text-[10px] font-medium uppercase tracking-wider md:text-sm">
                    {watch.name}
                  </h3>

                  <p className="mt-1 text-[8px] uppercase tracking-wider text-black/50 md:text-[10px]">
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