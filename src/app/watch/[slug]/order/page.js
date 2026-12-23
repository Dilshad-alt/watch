import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { watches } from "@/data/watches";
import OrderForm from "@/components/watch/OrderForm";
import { hasConfirmedPkrPrice } from "@/lib/ordering";

export function generateStaticParams() {
  return watches.map((watch) => ({
    slug: watch.slug,
  }));
}

export const metadata = {
  title: "Complete Your Order | DialDaur",
  robots: { index: false, follow: true },
};

export default async function OrderPage({ params }) {
  const { slug } = await params;
  const watch = watches.find((item) => item.slug === slug);

  if (!watch || !hasConfirmedPkrPrice(watch)) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#eeeeeb] text-[#101010]">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-6 sm:px-8 md:px-12 md:py-8">
        <Link
          href="/"
          prefetch={false}
          className="text-lg font-medium tracking-[0.3em] sm:text-xl sm:tracking-[0.4em]"
        >
          DialDaur
        </Link>

        <Link
          href={`/watch/${watch.slug}`}
          prefetch={false}
          className="whitespace-nowrap text-[11px] uppercase tracking-widest transition-opacity hover:opacity-70 sm:text-xs"
        >
          ← Back to Watch
        </Link>
      </header>

      <Suspense fallback={<div className="min-h-screen" />}>
        <OrderForm watch={watch} />
      </Suspense>
    </main>
  );
}
