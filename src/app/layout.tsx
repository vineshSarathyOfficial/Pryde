import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Loader from "./components/Loader";
import PageTransition from "./components/PageTransition";
import Navbar from "./components/Navbar";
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
  title: "Pryde",
  description: "Your trusted partner for fast and secure delivery services.",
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
        <Loader />
        <NavbarProvider>
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <NotificationAlert />
        </NavbarProvider>
      </body>
    </html>
  );
}
