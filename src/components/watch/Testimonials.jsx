"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./Testimonials.module.css";

const reviews = [
  {
    quote: "Looks great on the wrist.",
    author: "Hamza · Karachi",
    avatar: "/images/testimonials/customer-1.jpg",
    strap: "black",
  },
  {
    quote: "The finish feels premium.",
    author: "Ayesha · Karachi",
    avatar: "/images/testimonials/customer-2.jpg",
    strap: "steel",
  },
  {
    quote: "It arrived well packed.",
    author: "Bilal · Karachi",
    avatar: "/images/testimonials/customer-3.jpg",
    strap: "brown",
  },
  {
    quote: "The strap is comfortable.",
    author: "Zainab · Karachi",
    avatar: "/images/testimonials/customer-4.jpg",
    strap: "brown",
    olive: true,
  },
  {
    quote: "Easy to order on WhatsApp.",
    author: "Saad · Karachi",
    avatar: "/images/testimonials/customer-5.jpg",
    strap: "steel",
  },
];

function buildLane(offset, startShape) {
  const ordered = [...reviews.slice(offset), ...reviews.slice(0, offset)];
  const items = [...ordered, ordered[0]];

  return items.map((review, index) => ({
    ...review,
    shape:
      startShape === "round"
        ? index % 2 === 0
          ? "round"
          : "square"
        : index % 2 === 0
          ? "square"
          : "round",
  }));
}

const lanes = [buildLane(0, "round"), buildLane(2, "square")];

function WatchReview({ review, decorative = false }) {
  return (
    <figure
      className={styles.watch}
      data-shape={review.shape}
      data-strap={review.strap}
      data-dial={review.olive ? "olive" : "charcoal"}
    >
      <div className={styles.strap} aria-hidden="true" />
      <div className={styles.case}>
        <span className={styles.crown} aria-hidden="true" />
        <div className={styles.dial}>
          <span className={styles.markers} aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => (
              <i
                key={index}
                data-major={index % 3 === 0}
                style={{ "--angle": `${index * 30}deg` }}
              />
            ))}
          </span>

          <div className={styles.copy}>
            <div className={styles.avatar}>
              <Image
                src={review.avatar}
                alt={decorative ? "" : review.author}
                fill
                loading="eager"
                sizes="48px"
                className="object-cover object-top"
              />
            </div>

            <span
              className={styles.stars}
              role="img"
              aria-label="5 out of 5 stars"
            >
              ★★★★★
            </span>

            <blockquote>“{review.quote}”</blockquote>

            <span className={styles.author}>{review.author}</span>
          </div>
        </div>
      </div>
    </figure>
  );
}

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: "40px 0px" }
    );
    observer.observe(section);

    const onVisibilityChange = () => {
      setTabVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className={styles.section}
      aria-labelledby="testimonials-title"
      data-paused={paused}
      data-inview={inView && tabVisible}
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 md:px-12">
        <header className={styles.header}>
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-black/50 sm:text-xs">
              Sample reviews
            </p>
            <h2
              id="testimonials-title"
              className="mt-4 text-4xl font-light tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            >
              What our customers say.
            </h2>
          </div>

          <button
            className={styles.control}
            type="button"
            aria-pressed={paused}
            onClick={() => setPaused((value) => !value)}
          >
            <span className={styles.dot} aria-hidden="true" />
            {paused ? "Play animation" : "Pause animation"}
          </button>
        </header>
      </div>

      <div className={styles.lanes}>
        {lanes.map((row, laneIndex) => (
          <div
            key={laneIndex}
            className={`${styles.lane} ${laneIndex === 1 ? styles.reverse : ""}`}
          >
            <div className={styles.track}>
              <div className={styles.group}>
                {row.map((review, itemIndex) => (
                  <WatchReview
                    key={`${laneIndex}-a-${itemIndex}-${review.quote}`}
                    review={review}
                  />
                ))}
              </div>

              <div className={styles.group} data-copy="" aria-hidden="true">
                {row.map((review, itemIndex) => (
                  <WatchReview
                    key={`${laneIndex}-b-${itemIndex}-${review.quote}`}
                    review={review}
                    decorative
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
