import Link from "next/link";
import { notFound } from "next/navigation";
import GuideCoverImage from "@/components/blog/GuideCoverImage";
import { posts } from "../../../data/blog";

const guides = posts.filter((post) => post.sections);

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

async function getGuide(params) {
  const { slug } = await params;
  const guide = guides.find((post) => post.slug === slug);

  if (!guide) notFound();

  return guide;
}

export async function generateMetadata({ params }) {
  const { slug, title, description } = await getGuide(params);

  return {
    title: { absolute: `${title} | DialDaur` },
    description,
    alternates: {
      canonical: `https://dialdaur.vercel.app/blog/${slug}`,
    },
  };
}

export default async function GuidePage({ params }) {
  const guide = await getGuide(params);

  return (
    <main className="bg-[#eeeeeb] px-6 py-16 text-[#101010] sm:px-10 md:py-24">
      <article className="mx-auto w-full max-w-3xl">
        <Link href="/blog" className="text-sm underline underline-offset-4">
          ← Watch Guides
        </Link>

        <h1 className="mt-8 text-4xl font-light tracking-tight md:text-6xl">
          {guide.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-black/70">{guide.intro}</p>

        {guide.image && (
          <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#e5e5e1]">
            <GuideCoverImage
              src={guide.image}
              alt={guide.imageAlt || guide.title}
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        )}

        {guide.sections.map(({ title, text }) => (
          <section key={title} className="mt-10 border-t border-black/15 pt-6">
            <h2 className="text-2xl font-medium tracking-tight">{title}</h2>
            <p className="mt-3 leading-relaxed text-black/75">{text}</p>
          </section>
        ))}

        <Link
          href="/#collection"
          className="mt-10 inline-block rounded-full bg-[#101010] px-6 py-3 text-sm text-white"
        >
          Explore the DialDaur Collection
        </Link>
      </article>
    </main>
  );
}