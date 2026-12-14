import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#eeeeeb] text-white"
    >
      {/* Desktop Sculptural Obsidian Curves */}
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full md:block"
        aria-hidden="true"
      >
        {/* Left Editorial Shape */}
        <path
          d="
            M 0 0
            L 680 0
            C 825 0, 956 50, 976 168
            C 988 242, 1008 318, 1008 400
            C 1008 482, 988 558, 976 632
            C 958 722, 745 770, 340 772
            C 165 773, 60 784, 0 800
            Z
          "
          fill="#0d0d0d"
        />

        {/* Right Framing Flank */}
        <path
          d="
            M 1345 0
            L 1440 0
            L 1440 788
            C 1275 768, 1134 716, 1112 632
            C 1098 558, 1080 482, 1080 400
            C 1080 318, 1098 242, 1112 168
            C 1130 70, 1230 22, 1345 0
            Z
          "
          fill="#0d0d0d"
        />
      </svg>

      {/* Main Layout */}
      <div className="relative mx-auto flex min-h-[720px] w-full flex-col justify-between md:min-h-[760px] md:flex-row md:items-center lg:min-h-[820px]">
        {/* Left Editorial Content */}
        <div className="relative z-20 bg-[#0d0d0d] px-6 pb-20 pt-20 md:w-[54%] md:bg-transparent md:px-16 md:py-24 lg:px-24 xl:px-32">
          <p className="text-[10px] uppercase tracking-[0.42em] text-white/45 md:text-[11px]">
            03 / The Auren Philosophy
          </p>

          <h2 className="mt-7 text-5xl font-light leading-[1.02] tracking-tight text-[#f5f5f2] md:text-6xl lg:text-7xl xl:text-[5.25rem]">
            Beyond
            <br />
            Time.
          </h2>

          <p className="mt-7 max-w-md text-sm leading-[1.8] text-white/65 md:text-[15px]">
            An expression of precision and timeless character. Where exceptional
            craftsmanship meets contemporary design, every second becomes
            extraordinary.
          </p>

          <Link
            href="/#collection"
            className="group mt-10 inline-flex items-center gap-8 rounded-full bg-[#eeeeeb] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.25em] text-[#101010] transition-all duration-300 hover:bg-white hover:shadow-[0_12px_30px_rgba(255,255,255,0.16)]"
          >
            Explore Collection
            <span className="text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </Link>
        </div>

        {/* Watch Showcase */}
        <div className="relative flex min-h-[460px] items-center justify-center py-12 md:static md:min-h-0 md:py-0">
          {/* Mobile Curved Backdrop */}
          <svg
            viewBox="0 0 400 460"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full md:hidden"
            aria-hidden="true"
          >
            <path
              d="
                M 0 0
                L 105 0
                C 142 45, 174 135, 174 230
                C 174 325, 140 405, 86 440
                C 56 454, 22 458, 0 460
                Z
              "
              fill="#0d0d0d"
            />
            <path
              d="
                M 315 0
                L 400 0
                L 400 460
                C 348 446, 282 410, 252 350
                C 228 295, 224 260, 224 230
                C 224 150, 260 55, 315 0
                Z
              "
              fill="#0d0d0d"
            />
          </svg>

          <div className="relative z-10 aspect-[2/3] w-[260px] md:absolute md:left-[72.5%] md:top-1/2 md:w-[clamp(200px,26vw,410px)] md:-translate-x-[48.5%] md:-translate-y-1/2">
            <Image
              src="/images/watches/About Section Watch.png"
              alt="Luxury chronograph watch"
              fill
              sizes="(max-width: 768px) 260px, 385px"
              className="object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}