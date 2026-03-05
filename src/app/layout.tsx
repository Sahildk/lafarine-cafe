import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "La Farine Patisserie and Cafe",
  description:
    "Elegance and Old-World Charm. Artisanal Italian, Continental, and Bakery/Patisserie.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased font-sans bg-[#FDFBF7] text-[#2c2c2c]`}
      >
        {children}
      </body>
    </html>
  );
}
