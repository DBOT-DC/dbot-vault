import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DBOT Monitor — Uptime Dashboard",
  description: "Real-time uptime monitoring for all DBOT Industries services",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
