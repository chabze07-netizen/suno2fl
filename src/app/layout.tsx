import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Suno2FL - Suno to FLStudio Workflow", description: "Save Suno prompts and organize your FLStudio workflow" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><head><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2526358571112801" crossOrigin="anonymous"></script></head><body className="antialiased">{children}</body></html>
  );
}
