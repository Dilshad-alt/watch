import Link from "next/link";
import GuideCoverImage from "@/components/blog/GuideCoverImage";
import GuideSections from "@/components/blog/GuideSections";
import { posts } from "../../../data/blog";

const karachiPost = posts.find(
  (post) => post.slug === "buy-watches-online-karachi"
);

export const metadata = {
  title: {
    absolute: "How to Buy a Watch Online in Karachi | DialDaur",
  },
  description:
    "Learn what to check before buying a watch online in Karachi, from wrist fit and product photos to delivery charges and cash on delivery.",
  alternates: {
    canonical: "https://dialdaur.vercel.app/blog/buy-watches-online-karachi",
  },
};

const sections = [
  {
    title: "Start with the fit",
    parts: [
      "Wrap a soft measuring tape around the spot where you normally wear your watch. If you only have a ruler, use a strip of paper to mark the overlap and measure it flat—for step-by-step details, see ",
      {
        text: "how to measure your wrist for a watch",
        href: "/blog/how-to-measure-wrist-for-watch",
      },
      ". Ask for the strap’s usable length and the case measurements. A watch can fit around your wrist and still feel too large if the case extends past its edges.",
    ],
  },
  {
    title: "Check photos from more than one angle",
    text: "A front photo shows the dial clearly, while a side photo helps you judge the case thickness. Look for a close-up of the clasp or buckle as well. If a photo leaves you unsure about the dial colour or finish, ask the seller for a photo in daylight.",
  },
  {
    title: "Confirm the full price before ordering",
    text: "Check the watch price, delivery fee and final amount due. For example, a Rs. 1,999 watch with Rs. 200 delivery comes to Rs. 2,199. Ask about exchange or return terms before confirming, especially if you’re unsure about the fit.",
  },
  {
    title: "How ordering works at DialDaur",
    parts: [
      "DialDaur accepts Karachi Cash on Delivery orders confirmed through WhatsApp, with a flat Rs. 200 delivery fee per order. Choose a watch on its product page, select your quantity, and tap Order on WhatsApp to open a prefilled message showing the watch, Rs. 200 delivery charge, and total payable on delivery. Send the message so we can confirm availability, your address, and a Karachi delivery time before dispatch, then pay in cash when it arrives—review our ",
      {
        text: "delivery and cash-on-delivery policies",
        href: "/policies",
      },
      " before confirming.",
    ],
  },
];

export default function KarachiWatchBuyingGuide() {
  return (
    <main className="bg-[#eeeeeb] px-6 py-16 text-[#101010] md:py-24">
      <article className="mx-auto max-w-3xl">
        <Link href="/blog" className="text-sm underline underline-offset-4">
          ← Watch Guides
        </Link>

        <h1 className="mt-8 text-4xl font-light tracking-tight md:text-6xl">
          How to Buy a Watch Online in Karachi
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-black/70">
          Buying a watch online is easier when you know what to check before
          ordering. Start with how it will fit, how it looks from different
          angles and what you’ll pay when it arrives.
        </p>

        {karachiPost?.image && (
          <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#e5e5e1]">
            <GuideCoverImage
              src={karachiPost.image}
              alt={karachiPost.imageAlt || karachiPost.title}
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        )}

        <GuideSections sections={sections} />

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