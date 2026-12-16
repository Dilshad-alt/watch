import "lenis/dist/lenis.css";
import WatchHeroCanvas from "@/components/watch/WatchHeroCanvas";
import HeroHeader from "@/components/watch/HeroHeader";
import SmoothScroll from "@/components/watch/SmoothScroll";
import About from "@/components/watch/About";
import Collection from "@/components/watch/Collection";
import WearYourStyle from "@/components/watch/WearYourStyle";
import Testimonials from "@/components/watch/Testimonials";
import { getSiteUrl } from "@/lib/site";

const baseUrl = getSiteUrl();

export const metadata = {
  title: "DialDaur | Luxury Watches in Karachi — Time, Perfected.",
  description:
    "Discover DialDaur watches in Karachi. Browse our collection in PKR and order directly via WhatsApp with Cash on Delivery.",
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    title: "DialDaur | Luxury Watches in Karachi — Time, Perfected.",
    description:
      "Discover DialDaur watches in Karachi. Browse our collection in PKR and order directly via WhatsApp with Cash on Delivery.",
    url: baseUrl,
    siteName: "DialDaur",
    type: "website",
    images: [
      {
        url: `${baseUrl}/images/watches/About%20Section%20Watch.png`,
        alt: "DialDaur Luxury Chronograph Watch",
      },
    ],
  },
};

export default function Home() {
  return (
    <SmoothScroll>
      <main>
        <section id="watch-section" className="relative h-[500vh]">
          <div
            id="watch-stage"
            className="sticky top-0 h-dvh w-full overflow-hidden bg-[#eeeeeb] text-[#101010]"
          >
            {/* Navbar */}
            <HeroHeader />

            {/* Background Typography */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
              <h1
                id="watch-title"
                className="select-none whitespace-nowrap text-center text-[clamp(1.75rem,8.5vw,9.5rem)] font-light tracking-wide text-black/15"
              >
                DIALDAUR
              </h1>
            </div>

            {/* Watch Poster + Lazy-Loaded 3D Watch */}
            <div className="absolute inset-0 z-10">
              <WatchHeroCanvas />
            </div>

          {/* Orbital Lines */}
          <div
            id="watch-orbits"
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center opacity-0"
          >
            <svg
              viewBox="0 0 800 600"
              className="max-h-[72dvh] w-[85%] max-w-[850px] overflow-visible"
              fill="none"
            >
              {[25, -25, 65].map((angle) => (
                <ellipse
                  key={angle}
                  cx="400"
                  cy="300"
                  rx="350"
                  ry="115"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                  transform={`rotate(${angle} 400 300)`}
                />
              ))}
            </svg>
          </div>

          {/* Bounded Overlay Controls */}
          <div className="pointer-events-none absolute inset-0 z-30 mx-auto w-full max-w-7xl">
            {/* Chapter Indicators */}
            <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col gap-6 md:right-12 md:flex">
              {["01", "02", "03", "04", "05"].map((number, index) => (
                <div
                  key={number}
                  data-chapter={index}
                  className={`flex items-center gap-3 text-[10px] tracking-widest ${
                    index === 0 ? "opacity-100" : "opacity-30"
                  }`}
                >
                  <div
                    data-chapter-line={index}
                    className={`h-px bg-current ${
                      index === 0 ? "w-6" : "w-2"
                    }`}
                  />

                  {number}
                </div>
              ))}
            </div>

            {/* Product Caption */}
            <div
              id="watch-caption"
              className="absolute inset-x-0 bottom-7 mx-auto max-w-xl px-16 text-center sm:bottom-10 sm:px-20 md:px-6"
            >
              <p
                id="watch-subtitle"
                className="text-[10px] uppercase tracking-[0.35em] sm:tracking-[0.4em]"
              >
                A study in time
              </p>

              <p
                id="watch-description"
                className="mt-2.5 text-base font-light sm:mt-3 sm:text-lg"
              >
                Precision, in its purest form.
              </p>
            </div>

            {/* Scroll Hint */}
            <div className="absolute bottom-10 left-24 hidden items-center gap-4 md:flex">
              <span className="text-[10px] uppercase tracking-widest">
                Scroll to explore
              </span>

              <div className="h-10 w-px bg-current opacity-40" />
            </div>

            {/* Chapter Counter */}
            <div className="absolute bottom-10 right-24 hidden text-right md:block">
              <p className="text-[10px] uppercase tracking-widest opacity-50">
                Designed to endure
              </p>

              <p id="chapter-counter" className="mt-2 text-xs">
                01 / 05
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 z-40 h-[2px] w-full bg-current/10">
            <div
              id="scroll-progress"
              className="h-full w-full origin-left scale-x-0 bg-current"
            />
          </div>
        </div>
      </section>
      <Collection />
      <WearYourStyle />
      <About />
      <Testimonials />
      </main>
    </SmoothScroll>
  );
}