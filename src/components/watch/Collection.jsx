import Image from "next/image";
import Link from "next/link";
import { watches } from "@/data/watches";
import { formatPkr, hasConfirmedPkrPrice } from "@/lib/ordering";

export default function Collection() {
  return (
    <section
      id="collection"
      className="bg-[#eeeeeb] px-5 py-16 text-[#101010] sm:px-8 sm:py-20 md:px-12 md:py-28"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 sm:mb-12">
          <p className="text-[10px] uppercase tracking-[0.4em] text-black/50">
            Discover DialDaur
          </p>

          <h2 className="mt-4 text-4xl font-light tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            The Collection.
          </h2>

          <p className="mt-4 text-sm text-black/50">
            Find your signature timepiece.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 min-[360px]:gap-3 sm:gap-5 md:grid-cols-3 md:gap-6 lg:grid-cols-5">
          {watches.map((watch) => (
            <article
              key={watch.id}
              className="group rounded-2xl bg-[#e3e3df] p-2.5 transition-colors duration-300 hover:bg-[#dcdcd8] sm:p-3"
            >
              {/* Product Image */}
              <Link
                href={`/watch/${watch.slug}`}
                className="relative block aspect-square overflow-hidden rounded-xl bg-[#f5f5f2]"
              >
                <Image
                  src={watch.images[0]}
                  alt={watch.name}
                  fill
                  sizes="(max-width: 359px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 20vw"
                  className="object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                />

                <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-[9px] text-black sm:px-3">
                  {watch.category}
                </span>
              </Link>

              {/* Product Information */}
              <div className="px-1 pt-3 sm:pt-4">
                <Link href={`/watch/${watch.slug}`}>
                  <h3 className="truncate text-sm font-medium">
                    {watch.name}
                  </h3>
                </Link>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="truncate text-[10px] text-black/50">
                    {watch.category}
                  </span>

                  {hasConfirmedPkrPrice(watch) ? (
                    <span className="shrink-0 text-sm font-medium">
                      {formatPkr(watch.pricePkr)}
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-full border border-amber-900/20 bg-amber-950/5 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-amber-950/80">
                      PKR Pending
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-4 grid grid-cols-1 gap-1.5 min-[420px]:grid-cols-2 sm:gap-2">
                  <Link
                    href={`/watch/${watch.slug}`}
                    className="whitespace-nowrap rounded-full border border-black/20 px-2 py-2.5 text-center text-[10px] transition-colors hover:bg-black/5"
                  >
                    Details
                  </Link>

                  <Link
                    href={`/watch/${watch.slug}`}
                    className="whitespace-nowrap rounded-full bg-[#101010] px-2 py-2.5 text-center text-[10px] font-medium text-white transition-colors hover:bg-[#333333]"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}