import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "ALMEERA COLLECTION | Couture Tailoring for Women",
  description:
    "Exquisite handmade tailoring and bespoke craftsmanship for the refined woman.",
};

import { Toaster } from "sonner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        className={`${cormorant.variable} ${manrope.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <SmoothScroll />
        <Toaster position="top-center" richColors />
        {children}
      </body>
    </html>
  );
}
