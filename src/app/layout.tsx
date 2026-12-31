import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MWALIMU PRO",
  description: "Teknolojia kwa maendeleo ya elimu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sw">
      <body>{children}</body>
    </html>
  );
}
