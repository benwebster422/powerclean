import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Powerclean | Window Cleaning in SW11",
  description:
    "Five-star window cleaning in SW11 and nearby areas. Interior, exterior, rooftop, high-rise, commercial, and residential services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
