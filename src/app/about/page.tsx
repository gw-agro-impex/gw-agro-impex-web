import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "G&W Agro Impex Pvt. Ltd. is a leading global exporter of premium tractors, excavators, construction machinery, and genuine spare parts. Learn about our vision, mission, and the brands we supply.",
  openGraph: {
    url: "https://gwagroimpex.com/about",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    title: "About G&W Agro Impex — Global Machinery Exporter",
    description:
      "Leading exporter of premium tractors, excavators, construction machinery, and genuine spare parts from India.",
    images: ["/og-image.jpg"],
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
