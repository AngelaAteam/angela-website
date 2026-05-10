import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Angela Bauer — AI Consultant",
  description: "Angela Bauer is an AI Consultant based in Berlin. 16 years of digital business. Tailored AI strategy for founders and corporate teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
