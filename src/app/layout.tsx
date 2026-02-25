import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ToastProvider } from "@/components/ui/toast-provider";

export const metadata: Metadata = {
  title: "Smart Mobility — Rent Medical, Baby & Electronic Equipment in Qatar",
  description:
    "Qatar's premier rental platform for wheelchairs, baby gear, medical equipment, and electronics. Hourly, daily, weekly, and monthly rentals with delivery to airports, hotels, and homes.",
  keywords: [
    "rental Qatar",
    "wheelchair rental",
    "baby gear rental",
    "medical equipment",
    "electronics rental",
    "Doha rental",
  ],
  openGraph: {
    title: "Smart Mobility — Rent Medical, Baby & Electronic Equipment in Qatar",
    description:
      "Rent wheelchairs, baby gear, medical equipment & more. Delivered to your airport, hotel, or home.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#00479A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <ToastProvider />
        <Header />

        {/* Main content — padded for bottom nav on mobile */}
        <main className="pb-16 md:pb-0 min-h-screen">
          {children}
        </main>

        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}
