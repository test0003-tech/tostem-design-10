import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TOSTEM India — Premium Aluminium Windows & Doors | Japanese Innovation",
  description:
    "TOSTEM by LIXIL brings Japanese precision engineering to India with premium aluminium windows, doors, and facades. Explore our award-winning collection.",
  keywords: [
    "TOSTEM",
    "LIXIL",
    "aluminium windows",
    "aluminium doors",
    "Japanese windows",
    "premium doors India",
    "steel entrance doors",
    "aluminium facades",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
