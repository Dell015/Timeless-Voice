import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./studio.css";
import "./booking.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { themeScript } from "@/lib/theme-script";

const siteTitle = "Timeless Voice | Event Hosting & Voice-Over by Sir Sander";
const siteDescription = "Event hosting and voice-over by Sir Sander in Tuguegarao, Cagayan and Isabela. Explore services and prepare your booking inquiry.";

export const metadata: Metadata = {
  metadataBase: new URL("https://timelessvoice.studio"),
  title: { default: siteTitle, template: "%s | Timeless Voice" },
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "./",
    siteName: "Timeless Voice",
    locale: "en_PH",
    type: "website",
    images: [{ url: "/studio/microphone.webp", alt: "Studio microphone" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0e6" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0e0c" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className="antialiased">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
