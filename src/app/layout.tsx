import type { Metadata } from "next";
import { headers } from "next/headers";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OMAAKA — Contemporary Nigerian Ready-to-Wear",
  description:
    "OMAAKA is a Lagos-based contemporary fashion house reinterpreting ankara, adire and aso-oke through considered ready-to-wear — dresses, outerwear, knitwear and accessories made to last beyond the season.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const headersList = await headers();
  const userEmail = headersList.get("x-user-email") || null;

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <CartProvider>
          <AnnouncementBar />
          <Navbar userEmail={userEmail} />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
