import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Ticker from "@/components/layout/Ticker";
import FireCursor from "@/components/ui/FireCursor";
import CustomerSignupModal from "@/components/ui/CustomerSignupModal";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { ToastProvider } from "@/components/ui/Toast";
import { AuthProvider } from "@/components/auth/AuthProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Lumière Candles — Sculptural Soy Candles",
    template: "%s | Lumière Candles",
  },
  description:
    "Hand-poured, 100% clean coconut-soy sculptural candles. Zero paraffin, zero headache, pure dopamine burn.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800&family=Rubik:wght@600;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className="kawaii-bg font-body text-on-surface antialiased">
        <ToastProvider>
          <AuthProvider>
            <FireCursor />
            <header className="fixed top-0 w-full z-50 shadow-[0_4px_20px_rgba(255,93,143,0.08)]">
              <Ticker />
              <Navbar />
            </header>
            <main className="w-full pt-28 bg-transparent min-h-screen">
              {children}
            </main>
            <Footer />
            <CustomerSignupModal />
            <WhatsAppButton variant="floating" />
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
