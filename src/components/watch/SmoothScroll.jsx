"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);

    const handleScrollToTop = (event) => {
      event.preventDefault();
      lenis.scrollTo(0, { duration: 1.2 });
    };

    window.addEventListener("dialdaur:scroll-top", handleScrollToTop);

    return () => {
      window.removeEventListener("dialdaur:scroll-top", handleScrollToTop);
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return children;
}