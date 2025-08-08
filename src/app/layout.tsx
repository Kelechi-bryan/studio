"use client";

import { useState, useEffect } from 'react';
import type { Metadata } from "next";
import { CartProvider } from "@/contexts/CartContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/toaster";
import { Preloader } from '@/components/ui/preloader';
import "./globals.css";

// This is a client component, but we can still export metadata
// export const metadata: Metadata = {
//   title: "Apartmento Deluxe Showcase",
//   description: "Exquisite furniture for the discerning homeowner.",
//   icons: {
//     icon: "/file_00000000031861f8a766e71ab147eb79.png",
//   },
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // Adjust time as needed

    // Fallback to hide preloader if window.onload fires first
    const handleLoad = () => {
        setLoading(false);
    };
    window.addEventListener('load', handleLoad);


    return () => {
        clearTimeout(timer);
        window.removeEventListener('load', handleLoad);
    };
  }, []);

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <title>Apartmento Deluxe Showcase</title>
        <meta name="description" content="Exquisite furniture for the discerning homeowner." />
        <link rel="icon" href="/file_00000000031861f8a766e71ab147eb79.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <Preloader visible={loading} />
        <CartProvider>
          <div className={`flex flex-col min-h-screen transition-opacity duration-500 ${loading ? 'opacity-0' : 'opacity-100'}`}>
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
