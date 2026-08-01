import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Loader from "./components/Loader";
import PageTransition from "./components/PageTransition";
import Navbar from "./components/Navbar";
import { NavbarProvider } from "./context/NavbarContext";
import { NotificationAlert } from "./components/NotificationAlert";
import ApiLoaderProvider from "./components/ApiLoaderProvider";
import ApiLoaderOverlay from "./components/ApiLoaderOverlay";
import { SpeedInsights } from "@vercel/speed-insights/next";
// import './delivery-details/delivery-styles.css'

/** Set `NEXT_PUBLIC_API_LOADER_ENABLED=false` (or `0`, `no`, `off`) to disable the global API overlay. */
const isApiLoaderEnabled = (() => {
  const raw = process.env.NEXT_PUBLIC_API_LOADER_ENABLED;
  if (raw == null || raw === "") return true;
  const v = raw.toLowerCase().trim();
  return !["false", "0", "no", "off"].includes(v);
})();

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
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/android-chrome-192x192.png",
      },
      {
        rel: "android-chrome-512x512",
        url: "/android-chrome-512x512.png",
      },
    ],
  },
  manifest: "/site.webmanifest",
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
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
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
          {/* <DesktopGuard> */}
          <Loader />
          {isApiLoaderEnabled && (
            <>
              <ApiLoaderProvider />
              <ApiLoaderOverlay />
            </>
          )}
          <NavbarProvider>
            <Navbar />
            <PageTransition>{children}</PageTransition>
            <NotificationAlert />
          </NavbarProvider>
          {/* </DesktopGuard> */}
        </Suspense>
        <SpeedInsights />
      </body>
    </html>
  );
}
