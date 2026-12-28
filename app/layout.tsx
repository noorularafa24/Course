import type { Metadata } from "next";
import { SiteHeader } from "./components/site-header";
import "./globals.css";
import "./admin-readable.css";

export const metadata: Metadata = {
  title: "Selva Learn | Learn Today. Build Tomorrow.",
  description: "Upgrade your skills with industry-focused courses designed for your future.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col"><SiteHeader />{children}</body>
    </html>
  );
}
