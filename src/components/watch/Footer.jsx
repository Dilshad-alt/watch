export default function Footer() {
  return (
    <footer className="bg-[#101010] px-6 pb-8 text-white md:px-12">
      <div className="border-t border-white/15 pt-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <h2 className="text-3xl font-light tracking-[0.4em]">
              AUREN
            </h2>

            <p className="mt-4 text-sm text-white/50">
              Time, perfected.
            </p>
          </div>

          <nav className="flex gap-6 text-xs text-white/60">
            <a href="#watch-section">Collection</a>
            <a href="#craftsmanship">Craftsmanship</a>
            <a href="#about">About</a>
          </nav>
        </div>

        <div className="mt-16 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/50">
          <p>© 2026 AUREN. Independent design concept.</p>

          <p className="mt-3">
            3D model:{" "}
            <a
              href="https://sketchfab.com/3d-models/rolex-datejust-9ad3e4c91e91405d9fc526c8ef496d0e"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Rolex Datejust by Yevhen Artamonov
            </a>
            . Licensed under{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              CC BY 4.0
            </a>
            . Geometry and textures optimized for web.
          </p>

          <p className="mt-2">
            Not affiliated with Rolex.
          </p>
        </div>
      </div>
    </footer>
  );
}