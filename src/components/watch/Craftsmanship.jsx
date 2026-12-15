export default function Craftsmanship() {
  return (
    <section
      id="craftsmanship"
      className="bg-[#101010] px-5 py-20 text-white sm:px-8 sm:py-24 md:px-12 md:py-32 lg:py-36"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-white/40 sm:mb-8">
            01 / The philosophy
          </p>

          <h2 className="text-4xl font-light leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Every detail.
            <br />
            Every second.
          </h2>
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-base font-light leading-relaxed text-white/60 sm:text-lg">
            A celebration of precision, timeless design and mechanical
            craftsmanship. Every element considered, every detail refined.
          </p>

          <div className="mt-10 h-px w-full bg-white/20 sm:mt-12" />

          <p className="mt-6 text-xs uppercase tracking-[0.3em]">
            Time, perfected.
          </p>
        </div>
      </div>
    </section>
  );
}