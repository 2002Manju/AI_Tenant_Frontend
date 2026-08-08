import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Console · Multi-Tenant Sales Agent Platform",
  description: "Platform Administration and Tenant Provisioning Console",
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
