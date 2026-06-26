import type { Metadata } from "next";
import { ContactContent } from "@/components/ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact G&W Agro Impex in Amdabad, India for agriculture machinery export enquiries.",
};

export default function ContactPage() {
  return <ContactContent />;
}
