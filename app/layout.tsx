import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Naol Bayisa — Secure Engineering. Global Operations.",
  description:
    "Portfolio of Naol Bayisa — Information Systems student specializing in software engineering, cybersecurity, and global trade operations.",
  openGraph: {
    title: "Naol Bayisa — Secure Engineering. Global Operations.",
    description:
      "Cross-platform developer bridging secure engineering with supply-chain intelligence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-slate-black font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
