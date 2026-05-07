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
  title: 'Premier Estates | Luxury Residential Properties',
  description: 'Discover exceptional residential properties in the most sought-after neighbourhoods. Find your dream home with Premier Estates.',
  keywords: ['real estate', 'luxury homes', 'residential properties', 'dream home', 'property listings'],
  openGraph: {
    title: 'Premier Estates | Luxury Residential Properties',
    description: 'Discover exceptional residential properties in the most sought-after neighbourhoods.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
