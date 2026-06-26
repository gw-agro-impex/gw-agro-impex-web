import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://gwagroimpex.com/#organization",
      "name": "G&W Agro Impex Pvt. Ltd.",
      "url": "https://gwagroimpex.com",
      "logo": "https://gwagroimpex.com/og-image.jpg",
      "description":
        "Agriculture machinery and equipment export company — tractors, excavators, backhoe loaders, and more.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Amdabad Phata, Amdabad (Shirur)",
        "addressLocality": "Shirur",
        "addressRegion": "Maharashtra",
        "postalCode": "412210",
        "addressCountry": "IN",
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "sales",
        "telephone": "+91-9172521536",
        "email": "exports@gwagroimpex.com",
      },
      "areaServed": "Worldwide",
      "knowsAbout": [
        "Tractors",
        "Excavators",
        "Backhoe Loaders",
        "Skid Steer Loaders",
        "Agriculture Machinery Export",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://gwagroimpex.com/#website",
      "url": "https://gwagroimpex.com",
      "name": "G&W Agro Impex",
      "publisher": { "@id": "https://gwagroimpex.com/#organization" },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://gwagroimpex.com"),
  title: {
    default: "G&W Agro Impex — Agriculture Machinery Export Worldwide",
    template: "%s — G&W Agro Impex",
  },
  description:
    "G&W Agro Impex Pvt. Ltd. exports premium tractors, excavators, backhoe loaders, skid steers, and farm equipment worldwide from Maharashtra, India.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "G&W Agro Impex",
    title: "G&W Agro Impex — Agriculture Machinery Export Worldwide",
    description:
      "G&W Agro Impex Pvt. Ltd. exports premium tractors, excavators, backhoe loaders, skid steers, and farm equipment worldwide from Maharashtra, India.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "G&W Agro Impex — Agriculture Machinery Export",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "G&W Agro Impex — Agriculture Machinery Export Worldwide",
    description:
      "G&W Agro Impex Pvt. Ltd. exports premium tractors, excavators, backhoe loaders, skid steers, and farm equipment worldwide from Maharashtra, India.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head suppressHydrationWarning>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
