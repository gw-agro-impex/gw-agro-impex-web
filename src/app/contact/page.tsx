import type { Metadata } from "next";
import { ContactContent } from "@/components/ContactContent";

export const metadata: Metadata = {
  title: "Contact Us — Get a Quote",
  description:
    "Send an inquiry to G&W Agro Impex for export pricing, availability, and logistics on tractors, excavators, and agriculture machinery. Based in Shirur, Maharashtra, India.",
  openGraph: {
    url: "https://gwagroimpex.com/contact",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    title: "Contact G&W Agro Impex — Get a Quote",
    description:
      "Send an inquiry for export pricing on tractors, excavators, and agriculture machinery.",
    images: ["/og-image.jpg"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://gwagroimpex.com/#organization",
  name: "G&W Agro Impex Pvt. Ltd.",
  image: "https://gwagroimpex.com/og-image.jpg",
  url: "https://gwagroimpex.com",
  telephone: "+91-9172521536",
  email: "exports@gwagroimpex.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Amdabad Phata",
    addressLocality: "Shirur",
    addressRegion: "Maharashtra",
    postalCode: "412210",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "18.839812",
    longitude: "74.272280",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <ContactContent />
    </>
  );
}
