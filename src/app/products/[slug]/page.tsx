import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/products";
import { ProductDetailContent } from "@/components/ProductDetailContent";

const BASE = "https://gwagroimpex.com";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product Not Found", robots: { index: false } };
  return {
    title: product.name,
    description: product.shortDesc,
    openGraph: {
      url: `${BASE}/products/${product.slug}`,
      images: [{ url: product.image, width: 800, height: 600, alt: product.name }],
    },
    twitter: {
      title: product.name,
      description: product.shortDesc,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.fullTitle,
    description: product.description ?? product.shortDesc,
    image: `${BASE}${product.image}`,
    url: `${BASE}/products/${product.slug}`,
    brand: { "@type": "Brand", name: "G&W Agro Impex" },
    category: product.category,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
      seller: { "@id": `${BASE}/#organization` },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
      { "@type": "ListItem", position: 2, name: "Products", item: `${BASE}/products` },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${BASE}/products/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProductDetailContent product={product} />
    </>
  );
}
