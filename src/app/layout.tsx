import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yazh Decors - Madurai's Best Door Store | Premium Wood, PVC & WPC Doors",
  description: "Yazh Decors offers premium solid wood doors (Teak, Padauk), 100% waterproof PVC/WPC doors, and high-grade plywood in Madurai. Contact us for wholesale prices.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Yazh Decors - Madurai's Best Door Store",
    description: "Premium Solid Wood Doors, 100% Waterproof PVC/WPC Doors, and High-Grade Plywood in Madurai.",
    images: [
      {
        url: "/opengraph.jpg",
        width: 1200,
        height: 630,
        alt: "Yazh Decors",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        {children}
      </body>
    </html>
  );
}
