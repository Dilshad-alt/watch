"use client";

import { useEffect, useRef } from "react";
import { Center, Resize, useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function WatchModel({ active = true, onReady }) {
  const watchRef = useRef();
  const activeRef = useRef(active);
  const { scene } = useGLTF("/models/watch.glb");
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);
  const aspect = size.height > 0 ? size.width / size.height : 1;
  const responsiveScale = aspect < 0.85 ? Math.max(0.7, aspect / 0.85) : 1;

  useEffect(() => {
    activeRef.current = active;
    if (active) {
      ScrollTrigger.update();
      invalidate();
    }
  }, [active, invalidate]);

  useEffect(() => {
    if (activeRef.current) {
      invalidate();
    }
    const rafId = window.requestAnimationFrame(() => {
      onReady?.();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [invalidate, onReady, responsiveScale]);

  useGSAP(() => {
    const watch = watchRef.current;

    const title = document.getElementById("watch-title");
    const subtitle = document.getElementById("watch-subtitle");
    const description = document.getElementById("watch-description");
    const counter = document.getElementById("chapter-counter");
    const progressBar = document.getElementById("scroll-progress");
    const chapters = document.querySelectorAll("[data-chapter]");
    const chapterLines = document.querySelectorAll("[data-chapter-line]");

    const sections = [
      ["DIALDAUR", "A study in time", "Precision, in its purest form."],
      ["TIMELESS", "02 / Design", "Every angle. Considered."],
      ["CRAFTSMANSHIP", "03 / Engineering", "Excellence in every link."],
      ["THE DETAILS", "04 / Perfection", "Designed beyond time."],
      ["DIALDAUR", "05 / The Collection", "Time, perfected."],
    ];

    let currentIndex = -1;

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: "#watch-section",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
        invalidateOnRefresh: true,
      },
    });

    // Phase 1
    tl.to(watch.rotation, {
      y: Math.PI / 2,
      x: 0.12,
      z: -0.15,
      duration: 1,
    }, 0);

    tl.to(watch.position, {
      x: 0.2,
      y: -0.25,
      duration: 1,
    }, 0);

    // Phase 2
    tl.to(watch.rotation, {
      y: Math.PI,
      x: 0.06,
      z: -0.08,
      duration: 1,
    }, 1);

    tl.to(watch.scale, {
      x: 1.3,
      y: 1.3,
      z: 1.3,
      duration: 1,
    }, 1);

    tl.to(watch.position, {
      x: 0,
      y: -0.1,
      duration: 1,
    }, 1);

    tl.to("#watch-stage", {
      backgroundColor: "#101010",
      color: "#ffffff",
      duration: 1,
    }, 1);

    tl.to(title, {
      color: "rgba(255,255,255,0.10)",
      duration: 1,
    }, 1);

    // Phase 3
    tl.to(watch.rotation, {
      y: Math.PI * 1.5,
      x: -0.1,
      z: 0.1,
      duration: 1,
    }, 2);

    tl.to(watch.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 1,
    }, 2);

    // Orbital lines
    tl.to("#watch-orbits", {
      opacity: 1,
      duration: 0.6,
    }, 2.3);

    tl.to("#watch-orbits svg", {
      rotation: 45,
      scale: 1.1,
      duration: 1.5,
      transformOrigin: "50% 50%",
    }, 2.3);

    // Phase 4
    tl.to(watch.rotation, {
      y: Math.PI * 2,
      x: 0,
      z: 0,
      duration: 1,
    }, 3);

    tl.to(watch.position, {
      x: 0,
      y: 0,
      duration: 1,
    }, 3);

    tl.to("#watch-stage", {
      backgroundColor: "#eeeeeb",
      color: "#101010",
      duration: 1,
    }, 3);

    tl.to(title, {
      color: "rgba(0,0,0,0.15)",
      duration: 1,
    }, 3);

    tl.to("#watch-orbits", {
      opacity: 0,
      duration: 0.4,
    }, 3.6);

    // Scroll progress and chapter synchronization + R3F demand frame invalidation
    tl.eventCallback("onUpdate", () => {
      if (activeRef.current) {
        invalidate();
      }

      const progress = tl.progress();
      const chapterProgress = progress * 4;
      const index = Math.min(Math.round(chapterProgress), 4);
      const distance = Math.abs(chapterProgress - index);
      const opacity = Math.max(0, 1 - distance * 2);

      if (title) title.style.opacity = opacity;
      if (subtitle) subtitle.style.opacity = opacity;
      if (description) description.style.opacity = opacity;
      if (progressBar) progressBar.style.transform = `scaleX(${progress})`;

      if (index === currentIndex) return;

      currentIndex = index;

      if (title) title.textContent = sections[index][0];
      if (subtitle) subtitle.textContent = sections[index][1];
      if (description) description.textContent = sections[index][2];
      if (counter) {
        counter.textContent = `${String(index + 1).padStart(2, "0")} / 05`;
      }

      chapters.forEach((element, i) => {
        gsap.to(element, {
          opacity: i === index ? 1 : 0.3,
          duration: 0.3,
          overwrite: true,
        });
      });

      chapterLines.forEach((line, i) => {
        gsap.to(line, {
          width: i === index ? 24 : 8,
          duration: 0.3,
          overwrite: true,
        });
      });
    });

    ScrollTrigger.refresh();
    invalidate();

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [invalidate]);

  return (
    <group scale={responsiveScale}>
      <group ref={watchRef}>
        <Resize scale={2.5}>
          <Center>
            <primitive object={scene} />
          </Center>
        </Resize>
      </group>
    </group>
  );
}

useGLTF.preload("/models/watch.glb");
