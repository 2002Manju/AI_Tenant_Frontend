import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agent Platform · Multi-Tenant Sales Automation Console",
  description: "Enterprise Multi-Tenant AI Sales Operator & Compliance Platform",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
