import type { Metadata, Viewport } from "next";
import { PwaRegister } from "@/components/pwa-register";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bagay Hotel & Resort Menu",
  description:
    "A modern QR-code restaurant menu for Bagay Hotel & Resort with breakfast, pizza, burgers, drinks, desserts, and fresh juices.",
  applicationName: "Bagay Menu",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Bagay Menu",
    statusBarStyle: "default"
  },
  openGraph: {
    title: "Bagay Hotel & Resort Menu",
    description: "Browse Bagay Hotel & Resort's QR restaurant menu.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#a51624",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <PwaRegister />
        {children}
      </body>
    </html>
  );
}
