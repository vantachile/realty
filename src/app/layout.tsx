import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "vantachile",
  description: "vantachile",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-ink text-ivory font-sans">{children}</body>
    </html>
  );
}
