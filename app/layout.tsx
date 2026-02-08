import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Navbar } from "@/components/appUI/Navbar";
import { Footer } from "@/components/appUI/Footer";
import "./globals.css";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'Panel de Control - Data Insight Explorer',
  description: 'Dashboard interactivo de visualizacion de KPIs: ventas, rotacion de inventario e inventario disponible con asistente de IA.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Suspense fallback={null}>
            <NuqsAdapter>
              <div className="flex min-h-screen flex-col">
                <Navbar />

                <main className="grow">
                  {children}
                </main>

                <Footer />
              </div>
            </NuqsAdapter>
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
