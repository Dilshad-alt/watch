import Image from "next/image";
import Link from "next/link";
import { watches } from "@/data/watches";

export default function Collection() {
  return (
    <section
      id="collection"
      className="bg-[#eeeeeb] px-5 py-20 text-[#101010] md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12">
          <p className="text-[10px] uppercase tracking-[0.4em] text-black/50">
            Discover Auren
          </p>

          <h2 className="mt-4 text-5xl font-light tracking-tight md:text-7xl">
            The Collection.
          </h2>

          <p className="mt-4 text-sm text-black/50">
            Find your signature timepiece.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-5">
          {watches.map((watch) => (
            <article
              key={watch.id}
              className="group rounded-2xl bg-[#e3e3df] p-3 transition-colors duration-300 hover:bg-[#dcdcd8]"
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
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                />

                <span className="absolute right-2 top-2 rounded-full bg-white/90 px-3 py-1 text-[9px] text-black">
                  {watch.category}
                </span>
              </Link>

              {/* Product Information */}
              <div className="px-1 pt-4">
                <Link href={`/watch/${watch.slug}`}>
                  <h3 className="truncate text-sm font-medium">
                    {watch.name}
                  </h3>
                </Link>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-black/50">
                    {watch.category}
                  </span>

                  <span className="text-sm font-medium">
                    ${watch.price.toFixed(2)}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Link
                    href={`/watch/${watch.slug}`}
                    className="rounded-full border border-black/20 py-2.5 text-center text-[10px] transition-colors hover:bg-black/5"
                  >
                    Details
                  </Link>

                  <Link
                    href={`/watch/${watch.slug}`}
                    className="rounded-full bg-[#101010] py-2.5 text-center text-[10px] font-medium text-white transition-colors hover:bg-[#333333]"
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