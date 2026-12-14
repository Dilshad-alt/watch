import Link from "next/link";
import { notFound } from "next/navigation";
import { watches } from "@/data/watches";
import ProductGallery from "@/components/watch/ProductGallery";
import ProductDetails from "@/components/watch/ProductDetails";

export function generateStaticParams() {
  return watches.map((watch) => ({
    slug: watch.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const watch = watches.find((item) => item.slug === slug);

  if (!watch) return {};

  return {
    title: `${watch.name} | AUREN`,
    description: watch.description,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;

  const watch = watches.find((item) => item.slug === slug);

  if (!watch) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#eeeeeb] text-[#101010]">
      {/* Navbar */}
      <header className="flex items-center justify-between px-6 py-8 md:px-12">
        <Link href="/" className="text-xl tracking-[0.4em]">
          AUREN
        </Link>

        <Link
          href="/#collection"
          className="text-xs uppercase tracking-widest"
        >
          ← Back to Collection
        </Link>
      </header>

      {/* Product Section */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-8 md:grid-cols-2 md:px-12 md:pt-16">
        <ProductGallery
          images={watch.images}
          name={watch.name}
        />

        <ProductDetails watch={watch} />
      </section>
    </main>
  );
}