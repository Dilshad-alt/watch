import Link from "next/link";
import { getSiteUrl } from "@/lib/site";

export const metadata = {
  title: { absolute: "Privacy & Policies | DialDaur" },
  description:
    "Read DialDaur’s privacy, Karachi delivery, cash-on-delivery and order cancellation policies.",
  alternates: {
    canonical: new URL("/policies", getSiteUrl()).href,
  },
};

const policies = [
  {
    title: "Orders and delivery confirmation",
    text: "Please confirm an order only if you intend to receive it. We confirm the watch, price, delivery fee, address and delivery time on WhatsApp before dispatching your order within Karachi. If you need to cancel or reschedule, please message us before dispatch.",
  },
  {
    title: "Payment",
    text: "You can pay in cash at the time of delivery, or pay online in advance and get 5% off the watch price. We send the online payment details on WhatsApp. The confirmed total includes the watch price and the Rs. 200 delivery fee. We do not offer credit, instalments or payment at a later date.",
  },
  {
    title: "Refusing an order at delivery",
    text: "If you agreed to the Rs. 200 delivery fee before dispatch and decline the correct watch at your doorstep because you changed your mind, the delivery fee is payable at that time. You will not be charged the watch price. This fee does not apply if we send the wrong watch, it arrives damaged, or it materially differs from the product description.",
  },
  {
    title: "Product details and order issues",
    text: "Please review the photos, model and specifications before confirming. Message us if you have a question about the watch’s brand, origin or warranty. If an item is wrong, damaged or materially different from its listing, contact us on WhatsApp with your order details so we can review the issue and explain the available options.",
  },
  {
    title: "Privacy",
    text: "When you place an order, the details you enter in our order form are saved in our order records on Google Sheets and sent to us by email. We use the information you provide, such as your name, phone numbers, delivery address and map location, to confirm your order, arrange delivery and respond to support requests. If a delivery partner handles your order, we share the contact and address details needed for delivery. You can contact us on WhatsApp for questions about your information.",
  },
];

export default function PoliciesPage() {
  return (
    <main className="bg-[#eeeeeb] px-6 py-16 text-[#101010] sm:px-10 md:py-24">
      <div className="mx-auto w-full max-w-3xl">
        <Link href="/" className="text-sm underline underline-offset-4">
          ← Back to DialDaur
        </Link>

        <h1 className="mt-8 text-4xl font-light tracking-tight md:text-6xl">
          Privacy &amp; Policies
        </h1>

        {policies.map(({ title, text }) => (
          <section key={title} className="mt-10 border-t border-black/15 pt-6">
            <h2 className="text-2xl font-medium tracking-tight">{title}</h2>
            <p className="mt-3 leading-relaxed text-black/75">{text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}