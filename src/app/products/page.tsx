import type { Metadata } from "next";
import { ProductsContent } from "@/components/ProductsContent";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Browse tractors, rotavators, ploughs, trailers and farm implements exported worldwide by G&W Agro Impex.",
};

export default function ProductsPage() {
  return <ProductsContent />;
}
