import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PageBridge Books | Your Wholesale Book Partner",
  description: "B2B Wholesale Book Distribution & Retail Supply. Connecting book wholesalers with retail shops, e-commerce sellers, Amazon FBA & Flipkart vendors.",
  keywords: ["wholesale books", "B2B book distribution", "Amazon FBA supplier", "Flipkart vendor supplier", "bulk books", "PageBridge Books"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
