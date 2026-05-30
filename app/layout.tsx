import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://digital-sashi.vercel.app"),
  title: "Free 1:1 Digital Marketing Consultation | Digital Sashi",
  description:
    "Book a free 1:1 consultation and get a customized marketing strategy designed specifically for your business.",
  openGraph: {
    title: "Get More Customers and Sales With a Customized Marketing Plan",
    description:
      "Book a free 1:1 consultation and get a clear marketing plan based on your business, goals, and current situation.",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1600,
        height: 1600,
        alt: "Digital Sashi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free 1:1 Digital Marketing Consultation",
    description:
      "Get a customized marketing strategy and clear action plan for your business.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
