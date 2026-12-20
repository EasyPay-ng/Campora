import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Campora | Find a place that feels right",
  description: "A better way to discover, buy, rent and list property in Nigeria.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG">
      <body>{children}</body>
    </html>
  );
}
