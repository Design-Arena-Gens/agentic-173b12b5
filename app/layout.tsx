import type { Metadata } from "next";
import "./globals.css";
import { GOOGLE_FONT_LINK } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Shower Curtain Mockup Designer",
  description: "Create custom shower curtain designs with patterns, colors, and graphics."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={GOOGLE_FONT_LINK} />
      </head>
      <body>{children}</body>
    </html>
  );
}
