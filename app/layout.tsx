import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chrokshette by Rasha | Handmade with a little love",
  description: "Playful handmade crochet key rings, charms and tiny keepsakes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
