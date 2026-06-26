import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsContent } from "@/components/ProductsContent";

export const metadata: Metadata = {
  title: "Tractors, Excavators & Farm Equipment for Export",
  description:
    "Browse 30+ premium agriculture machines — tractors, excavators, backhoe loaders, skid steers, generators — exported worldwide by G&W Agro Impex.",
  openGraph: {
    url: "https://gwagroimpex.com/products",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    title: "Tractors, Excavators & Farm Equipment for Export",
    description:
      "Browse 30+ premium agriculture machines exported worldwide by G&W Agro Impex.",
    images: ["/og-image.jpg"],
  },
};

export default function ProductsPage() {
  return (
    <Suspense>
      <ProductsContent />
    </Suspense>
  );
}
