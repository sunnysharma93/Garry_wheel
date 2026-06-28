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
  title: "Garry Prime Wheels - New & Used Cars, Insurance, Car Care, VIP Numbers in Tilpat-Sehatpur",
  description: "Complete auto care solutions in Tilpat-Sehatpur Road. New & used cars, VIP numbers, car insurance, ceramic coating, steam wash, and premium car care services. Call 97114 09097.",
  keywords: "car care, new cars, used cars, VIP numbers, car insurance, ceramic coating, steam wash, Tilpat-Sehatpur, Sehpur Road, Faridabad, car wash, car polish, anti-rust treatment",
  authors: [{ name: "Garry Prime Wheels" }],
  creator: "Garry Prime Wheels",
  publisher: "Garry Prime Wheels",
  openGraph: {
    title: "Garry Prime Wheels - Complete Auto Care Solutions",
    description: "Your trusted partner for new & used cars, VIP numbers, insurance, and premium car care services in Tilpat-Sehatpur Road.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
