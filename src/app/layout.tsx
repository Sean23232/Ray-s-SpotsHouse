import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ray's SportsHouse Website Design Proposal | Web Designs Lab",
  description:
    "A custom website design and development proposal for Ray's SportsHouse Soulard and West locations, prepared by Web Designs Lab.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#090806] text-white antialiased">{children}</body>
    </html>
  );
}
