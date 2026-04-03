import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DBOT NFT Gallery",
  description: "Explore and discover unique digital collectibles",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased">
        <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <a href="/" className="text-xl font-bold tracking-tight">
              <span className="text-primary">DBOT</span>{" "}
              <span className="text-muted-foreground font-normal">NFT Gallery</span>
            </a>
            <nav className="flex items-center gap-4">
              <a href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Gallery
              </a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t py-8 text-center text-sm text-muted-foreground">
          <div className="mx-auto max-w-7xl px-4">
            DBOT Industries — NFT Gallery © {new Date().getFullYear()}
          </div>
        </footer>
      </body>
    </html>
  );
}
