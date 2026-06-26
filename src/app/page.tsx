import type { Metadata } from "next";
import { HomeContent } from "@/components/HomeContent";

export const metadata: Metadata = {
  title: "Export Tractors, Excavators & Agriculture Machinery — G&W Agro Impex",
  description:
    "Premium tractors and agriculture machinery exported globally with end-to-end logistics support.",
};

export default function Home() {
  return <HomeContent />;
}
