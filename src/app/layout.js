import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/watch/SmoothScroll";
import Footer from "@/components/watch/Footer";
import WhatsAppButton from "@/components/watch/WhatsAppButton";
import ScrollToTopButton from "@/components/watch/ScrollToTopButton";
import { getSiteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "DialDaur | Time, Perfected.",
  description:
    "Explore DialDaur’s curated watch collection in Karachi with Cash on Delivery and direct WhatsApp ordering.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    siteName: "DialDaur",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>
          {children}
          <Footer />
        </SmoothScroll>
        <ScrollToTopButton />
        <WhatsAppButton />
      </body>
    </html>
  );
}