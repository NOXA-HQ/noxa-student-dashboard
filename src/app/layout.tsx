import type { Metadata } from "next";
// Self-hosted Geist (same fonts as next/font/google, but no network needed at build time)
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Noxa · Student dashboard",
    template: "%s · Noxa",
  },
  description:
    "A student productivity dashboard — plan your week, one class at a time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
