import type { Metadata } from "next";
import { HomeContent } from "@/components/HomeContent";

export const metadata: Metadata = {
  title: "Export Tractors, Excavators & Agriculture Machinery — G&W Agro Impex",
  description:
    "G&W Agro Impex exports premium tractors, excavators, backhoe loaders, and farm equipment globally. Direct from India with end-to-end logistics support.",
  openGraph: {
    url: "https://gwagroimpex.com",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    title: "Export Tractors, Excavators & Agriculture Machinery — G&W Agro Impex",
    description:
      "G&W Agro Impex exports premium tractors, excavators, backhoe loaders, and farm equipment globally.",
    images: ["/og-image.jpg"],
  },
};

export default function Home() {
  return <HomeContent />;
}
