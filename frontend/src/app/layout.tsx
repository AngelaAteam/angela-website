import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Angela Bauer — AI Consultant",
  description: "Angela Bauer ist AI Consultant in Berlin. 16 Jahre Digital Business. Strategische KI-Beratung für Unternehmen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
