import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Coasting",
    default: "Coasting",
  },
  description: "My personal platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} font-sans tracking-tight`}>
        {children}
      </body>
    </html>
  );
}
