import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Indie SaaS Lab - 500+ AI-Powered Micro-SaaS Tools | For Sale 2025",
  description:
    "Rapid SaaS weaponization: 48-hour MVPs built with AI. Portfolio of 500+ micro-SaaS tools ready to flip for $50k+. Browse AI-powered products for sale on Acquire.com.",
  keywords:
    "micro saas for sale 2025, saas for sale, micro saas, ai saas tools, acquire.com listings, mvp development, saas flip",
  authors: [{ name: "Indie SaaS Lab" }],
  openGraph: {
    title: "Indie SaaS Lab - Micro-SaaS Portfolio",
    description:
      "500+ AI-powered micro-SaaS tools built in 48 hours. MVPs ready to flip.",
    type: "website",
  },
  robots: "index, follow",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta
          name="description"
          content="Rapid SaaS weaponization: 48-hour MVPs built with AI. Portfolio of 500+ micro-SaaS tools ready to flip."
        />
        <meta
          name="keywords"
          content="micro saas for sale 2025, saas for sale, micro saas, ai saas tools, acquire.com listings"
        />
      </head>
      <body className="bg-monokai-bg text-monokai-text antialiased">
        {children}
      </body>
    </html>
  );
}
