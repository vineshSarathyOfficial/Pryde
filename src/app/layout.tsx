import type { Metadata } from "next";
import { Suspense } from 'react'
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Loader from "./components/Loader";
import PageTransition from "./components/PageTransition";
import Navbar from "./components/Navbar";
import DesktopGuard from "./components/DesktopGuard";
import { NavbarProvider } from "./context/NavbarContext";
import { NotificationAlert } from "./components/NotificationAlert";
// import './delivery-details/delivery-styles.css'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pryde Delivery",
  description:
    "Experience the most affordable, fastest, and safest intra-city parcel delivery — built for both businesses and individuals. From doorstep pickup to secure drop-off. Deliver with pryde!",
  icons: {
    icon: "/favicon.ico",          // main tab icon
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png" // optional if you have it
  },
  openGraph: {
    title: "Pryde Delivery",
    description:
      "Experience the most affordable, fastest, and safest intra-city parcel delivery — built for both businesses and individuals.",
    url: "https://www.pryde.co.in",
    siteName: "Pryde Delivery",
    // images: [
    //   {
    //     url: "/og-image.png", // your OG preview image
    //     width: 1200,
    //     height: 630,
    //   },
    // ],
    type: "website",
  },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
<Suspense fallback={<>...</>}>
        <DesktopGuard>
          <Loader />
          <NavbarProvider>
            <Navbar />
            <PageTransition>{children}</PageTransition>
            <NotificationAlert />
          </NavbarProvider>
        </DesktopGuard>
        </Suspense>
      </body>
    </html>
  );
}
