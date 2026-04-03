import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dogechain RPC Status",
  description: "Real-time Dogechain RPC endpoint status checker",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
