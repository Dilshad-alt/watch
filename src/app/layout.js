import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/watch/SmoothScroll";
import Footer from "@/components/watch/Footer";
import WhatsAppButton from "@/components/watch/WhatsAppButton";
import ScrollToTopButton from "@/components/watch/ScrollToTopButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "DialDaur | Time, Perfected.",
  description: "An immersive luxury watch experience.",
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