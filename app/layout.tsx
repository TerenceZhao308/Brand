import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://lumiere-fragrance-home.netlify.app"),
  title: "LUMIÈRE — A Fragrance Made of Light",
  description:
    "A luxury fragrance brand crafted with white florals, warm woods, and soft amber.",
  openGraph: {
    title: "LUMIÈRE — A Fragrance Made of Light",
    description:
      "A luxury fragrance brand crafted with white florals, warm woods, and soft amber.",
    type: "website",
    siteName: "LUMIÈRE",
    images: [
      {
        url: "/images/perfume-hero.png",
        width: 1086,
        height: 1448,
        alt: "LUMIÈRE Eau de Parfum bottle with white florals"
      }
    ]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
