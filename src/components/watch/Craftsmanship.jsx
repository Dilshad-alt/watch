export default function Craftsmanship() {
  return (
    <section
      id="craftsmanship"
      className="bg-[#101010] px-6 py-24 text-white md:px-20 md:py-40"
    >
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
        <div>
          <p className="mb-8 text-xs uppercase tracking-[0.4em] text-white/40">
            01 / The philosophy
          </p>

          <h2 className="text-5xl font-light leading-tight md:text-7xl">
            Every detail.
            <br />
            Every second.
          </h2>
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-lg font-light leading-relaxed text-white/60">
            A celebration of precision, timeless design and mechanical
            craftsmanship. Every element considered, every detail refined.
          </p>

          <div className="mt-12 h-px w-full bg-white/20" />

          <p className="mt-6 text-xs uppercase tracking-[0.3em]">
            Time, perfected.
          </p>
        </div>
      </div>
    </section>
  );
}