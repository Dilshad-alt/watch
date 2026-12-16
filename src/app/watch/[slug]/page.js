import Link from "next/link";
import { notFound } from "next/navigation";
import { watches } from "@/data/watches";
import ProductGallery from "@/components/watch/ProductGallery";
import ProductDetails from "@/components/watch/ProductDetails";
import { formatPkr, hasConfirmedPkrPrice } from "@/lib/ordering";
import { getSiteUrl } from "@/lib/site";

export function generateStaticParams() {
  return watches.map((watch) => ({
    slug: watch.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const watch = watches.find((item) => item.slug === slug);

  if (!watch) return {};

  const baseUrl = getSiteUrl();
  const canonicalUrl = `${baseUrl}/watch/${watch.slug}`;
  const title = `${watch.name} — ${watch.category} Watch | DialDaur`;
  const priceText = hasConfirmedPkrPrice(watch)
    ? ` Available in Karachi for ${formatPkr(watch.pricePkr)} with Cash on Delivery.`
    : " Cash on Delivery available in Karachi.";
  const description = `${watch.description}${priceText}`;
  const primaryImage = watch.images[0]
    ? `${baseUrl}${watch.images[0]}`
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "DialDaur",
      type: "website",
      images: primaryImage ? [{ url: primaryImage, alt: watch.name }] : undefined,
    },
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
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-6 sm:px-8 md:px-12 md:py-8">
        <Link
          href="/"
          prefetch={false}
          className="text-lg font-medium tracking-[0.3em] sm:text-xl sm:tracking-[0.4em]"
        >
          DialDaur
        </Link>

        <Link
          href="/#collection"
          prefetch={false}
          className="whitespace-nowrap text-[11px] uppercase tracking-widest transition-opacity hover:opacity-70 sm:text-xs"
        >
          ← Back to Collection
        </Link>
      </header>

      {/* Product Section */}
      <section className="mx-auto grid w-full max-w-7xl gap-8 px-5 pb-20 pt-6 sm:px-8 md:grid-cols-2 md:gap-12 md:px-12 md:pb-28 md:pt-12 lg:gap-16">
        <ProductGallery
          images={watch.images}
          name={watch.name}
        />

        <ProductDetails watch={watch} />
      </section>
    </main>
  );
}