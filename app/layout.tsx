import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mudassar-yasin-portfolio.paysavodev.chatgpt.site"),
  title: "Mudassar Yasin | Laravel Backend Developer",
  description: "Portfolio of Mudassar Yasin, a Laravel backend developer building fintech, SaaS and API-driven products.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Mudassar Yasin | Laravel Backend Developer",
    description: "Secure Laravel backends, fintech integrations and multi-tenant SaaS products.",
    type: "website",
    url: "/",
    images: [{ url: "/og.png", width: 1733, height: 908, alt: "Mudassar Yasin - Laravel Backend Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mudassar Yasin | Laravel Backend Developer",
    description: "Secure Laravel backends, fintech integrations and multi-tenant SaaS products.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
