import Link from "next/link";
import GuideCoverImage from "@/components/blog/GuideCoverImage";
import { posts } from "../../data/blog";

export const metadata = {
  title: { absolute: "Watch Guides | DialDaur" },
  description: "Practical guides on buying, sizing and choosing a watch.",
  alternates: {
    canonical: "https://dialdaur.vercel.app/blog",
  },
};

export default function BlogPage() {
  return (
    <main className="bg-[#eeeeeb] px-6 py-16 text-[#101010] sm:px-10 md:py-24 lg:px-16">
      <div className="mx-auto w-full max-w-5xl">
        <h1 className="text-4xl font-light tracking-tight md:text-6xl">
          Watch Guides
        </h1>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {posts.map(({ slug, title, description, image, imageAlt }) => (
            <article
              key={slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white"
            >
              <Link
                href={`/blog/${slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-[#e5e5e1]"
              >
                <GuideCoverImage
                  src={image}
                  alt={imageAlt || title}
                  sizes="(max-width: 639px) 100vw, 50vw"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h2 className="text-2xl font-medium tracking-tight">{title}</h2>
                <p className="mt-3 leading-relaxed text-black/70">{description}</p>
                <div className="mt-auto pt-6">
                  <Link
                    href={`/blog/${slug}`}
                    className="text-sm underline underline-offset-4"
                    aria-label={`Read ${title}`}
                  >
                    Read the guide →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}