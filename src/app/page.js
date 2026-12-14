import WatchScene from "@/components/watch/WatchScene";
import Craftsmanship from "@/components/watch/Craftsmanship";
import Specifications from "@/components/watch/Specifications";
import About from "@/components/watch/About";
import Collection from "@/components/watch/Collection";
import WearYourStyle from "@/components/watch/WearYourStyle";

export default function Home() {
  return (
    <main>
      <section id="watch-section" className="relative h-[500vh]">
        <div
          id="watch-stage"
          className="sticky top-0 h-screen w-full overflow-hidden bg-[#eeeeeb] text-[#101010]"
        >
          {/* Navbar */}
          <header className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-6 md:px-12">
            <a href="#" className="text-xl font-medium tracking-[0.4em]">
              AUREN
            </a>

            <nav className="hidden gap-10 text-xs uppercase tracking-widest md:flex">
              <a href="#watch-section">Collection</a>
              <a href="#craftsmanship">Craftsmanship</a>
              <a href="#about">About</a>
            </nav>

            <span className="text-xs uppercase tracking-widest">
              Est. 2026
            </span>
          </header>

          {/* Background Typography */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <h1
              id="watch-title"
              className="text-[13vw] font-light tracking-wide text-black/15"
            >
              AUREN
            </h1>
          </div>

          {/* 3D Watch */}
          <div className="absolute inset-0 z-10">
            <WatchScene />
          </div>

          {/* Orbital Lines */}
          <div
            id="watch-orbits"
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center opacity-0"
          >
            <svg
              viewBox="0 0 800 600"
              className="w-[85%] max-w-[850px] overflow-visible"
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

          {/* Chapter Indicators */}
          <div className="pointer-events-none absolute right-8 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-6 md:flex">
            {["01", "02", "03", "04", "05"].map((number, index) => (
              <div
                key={number}
                data-chapter={index}
                className={`flex items-center gap-3 text-[10px] tracking-widest ${index === 0 ? "opacity-100" : "opacity-30"
                  }`}
              >
                <div
                  data-chapter-line={index}
                  className={`h-px bg-current ${index === 0 ? "w-6" : "w-2"
                    }`}
                />

                {number}
              </div>
            ))}
          </div>

          {/* Product Caption */}
          <div
            id="watch-caption"
            className="pointer-events-none absolute bottom-10 z-30 w-full px-4 text-center"
          >
            <p
              id="watch-subtitle"
              className="text-[10px] uppercase tracking-[0.4em]"
            >
              A study in time
            </p>

            <p id="watch-description" className="mt-3 text-lg font-light">
              Precision, in its purest form.
            </p>
          </div>

          {/* Scroll Hint */}
          <div className="absolute bottom-10 left-12 z-30 hidden items-center gap-4 md:flex">
            <span className="text-[10px] uppercase tracking-widest">
              Scroll to explore
            </span>

            <div className="h-10 w-px bg-current opacity-40" />
          </div>

          {/* Chapter Counter */}
          <div className="absolute bottom-10 right-12 z-30 hidden text-right md:block">
            <p className="text-[10px] uppercase tracking-widest opacity-50">
              Designed to endure
            </p>

            <p id="chapter-counter" className="mt-2 text-xs">
              01 / 05
            </p>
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
      <Collection/>
      <WearYourStyle />
       <About />
      <Craftsmanship />
      <Craftsmanship />
      <Specifications />
     
    </main>
  );
}