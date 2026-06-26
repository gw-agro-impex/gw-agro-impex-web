"use client";

import { useState, useRef } from "react";
import { X, ArrowLeft, Upload, ChevronDown, Check, Loader2 } from "lucide-react";
import { cn } from "../lib/utils";

export type InquiryProduct = {
  name: string;
  image: string;
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  product: InquiryProduct;
};

const UNITS = ["Units", "Pieces", "Sets", "Pairs", "Dozen", "Gross", "Metric Ton"];

const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Angola", "Argentina", "Australia",
  "Austria", "Azerbaijan", "Bahrain", "Bangladesh", "Belgium", "Brazil",
  "Canada", "Chile", "China", "Colombia", "Croatia", "Czech Republic",
  "Denmark", "Egypt", "Ethiopia", "Finland", "France", "Germany", "Ghana",
  "Greece", "Hungary", "India", "Indonesia", "Iran", "Iraq", "Ireland",
  "Israel", "Italy", "Japan", "Jordan", "Kenya", "Kuwait", "Malaysia",
  "Mexico", "Morocco", "Myanmar", "Nepal", "Netherlands", "New Zealand",
  "Nigeria", "Norway", "Oman", "Pakistan", "Peru", "Philippines", "Poland",
  "Portugal", "Qatar", "Romania", "Russia", "Saudi Arabia", "South Africa",
  "South Korea", "Spain", "Sri Lanka", "Sudan", "Sweden", "Switzerland",
  "Syria", "Tanzania", "Thailand", "Tunisia", "Turkey", "UAE", "Uganda",
  "Ukraine", "United Kingdom", "United States", "Uzbekistan", "Vietnam",
  "Yemen", "Zimbabwe",
];

const PREFIXES = [
  { code: "+91", label: "🇮🇳 +91" },
  { code: "+1",  label: "🇺🇸 +1"  },
  { code: "+44", label: "🇬🇧 +44" },
  { code: "+971",label: "🇦🇪 +971"},
  { code: "+966",label: "🇸🇦 +966"},
  { code: "+92", label: "🇵🇰 +92" },
  { code: "+880",label: "🇧🇩 +880"},
  { code: "+86", label: "🇨🇳 +86" },
  { code: "+49", label: "🇩🇪 +49" },
  { code: "+61", label: "🇦🇺 +61" },
  { code: "+55", label: "🇧🇷 +55" },
  { code: "+27", label: "🇿🇦 +27" },
  { code: "+234",label: "🇳🇬 +234"},
  { code: "+254",label: "🇰🇪 +254"},
];

const field =
  "w-full border border-border rounded-lg px-4 py-3 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-colors";
const label = "block text-sm font-semibold text-foreground mb-1.5";

export function InquiryModal({ isOpen, onClose, product }: Props) {
  const [step, setStep] = useState<1 | 2>(1);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  // Step 1
  const [qty, setQty] = useState("1");
  const [unit, setUnit] = useState("");
  const [country, setCountry] = useState("");
  const [remarks, setRemarks] = useState("");
  const [fileName, setFileName] = useState("");

  // Step 2
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [prefix, setPrefix] = useState("+91");
  const [phone, setPhone] = useState("");

  function handleClose() {
    onClose();
    setTimeout(() => {
      setStep(1);
      setDone(false);
      setQty("1");
      setUnit("");
      setCountry("");
      setRemarks("");
      setFileName("");
      setName("");
      setCompany("");
      setEmail("");
      setPrefix("+91");
      setPhone("");
    }, 250);
  }

  if (!isOpen) return null;

  if (done) {
    return (
      <Overlay onClose={handleClose}>
        <div className="p-10 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full grid place-items-center mx-auto mb-5">
            <Check size={28} className="text-primary" />
          </div>
          <h3 className="font-heading text-2xl font-bold mb-2">Inquiry Sent!</h3>
          <p className="text-muted-foreground text-sm mb-1">
            Thank you, <span className="font-semibold text-foreground">{name}</span>.
          </p>
          <p className="text-muted-foreground text-sm mb-7">
            We'll get back to you within 24 hours.
          </p>
          <button
            onClick={handleClose}
            className="bg-primary text-white font-semibold px-10 py-3 rounded-xl hover:bg-primary/90 transition-all"
          >
            Done
          </button>
        </div>
      </Overlay>
    );
  }

  if (step === 1) {
    return (
      <Overlay onClose={handleClose}>
        <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-border">
            <h2 className="font-heading text-lg font-bold">Send Product Inquiry</h2>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close"
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <div className="px-6 pt-5 pb-6 space-y-5">
            {/* Product preview */}
            <div className="flex items-center gap-3 bg-muted rounded-xl p-3 border border-border">
              <img
                src={product.image}
                alt={product.name}
                className="w-14 h-14 rounded-lg object-cover bg-white border border-border shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/products/placeholder.svg";
                }}
              />
              <div className="min-w-0">
                <p className="font-semibold text-sm leading-snug line-clamp-2">{product.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">MOQ: 1 Unit</p>
              </div>
            </div>

            {/* Section label */}
            <p className="font-heading font-bold text-[15px]">Product Requirements</p>

            {/* Quantity + Unit */}
            <div>
              <p className={label}>
                Quantity Required <span className="text-red-500">*</span>
              </p>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  required
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  className={cn(field, "w-24")}
                />
                <div className="relative flex-1">
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className={cn(field, "appearance-none pr-9")}
                  >
                    <option value="">Select Unit</option>
                    {UNITS.map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Location */}
            <div>
              <p className={label}>
                Delivery Location <span className="text-red-500">*</span>
              </p>
              <div className="relative">
                <select
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className={cn(field, "appearance-none pr-9")}
                >
                  <option value="">Select country</option>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                />
              </div>
            </div>

            {/* Remarks */}
            <div>
              <p className={label}>
                Requirements / Remarks <span className="text-red-500">*</span>
              </p>
              <textarea
                required
                rows={4}
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Specify any special requirements, delivery timeline, or additional details..."
                className={cn(field, "resize-y")}
              />
            </div>

            {/* File upload */}
            <div>
              <p className={label}>
                Attach Files{" "}
                <span className="text-xs font-normal text-muted-foreground">(Optional)</span>
              </p>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-full border-2 border-dashed border-border rounded-xl py-5 flex flex-col items-center gap-2 text-muted-foreground hover:border-primary/40 hover:bg-muted/50 transition-all"
              >
                <Upload size={20} />
                <span className="text-sm">{fileName || "Upload images or files"}</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*,.pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setFileName(f.name);
                }}
              />
            </div>

            {/* CTA */}
            <button
              type="submit"
              className="w-full bg-dark text-white font-semibold py-4 rounded-xl hover:bg-dark/85 transition-all text-sm mt-2"
            >
              Continue to Send Inquiry
            </button>
          </div>
        </form>
      </Overlay>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/inquiries/product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: product.name,
          productImage: product.image,
          quantity: qty,
          unit: unit || "Units",
          deliveryCountry: country,
          remarks,
          name,
          company,
          email,
          phonePrefix: prefix,
          phone,
        }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error((json as { error?: string }).error ?? "Failed to send");
      }
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <Overlay onClose={handleClose}>
      <form onSubmit={handleSubmit}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={15} /> Back
          </button>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-6 pt-5 pb-6 space-y-4">
          <h2 className="font-heading text-lg font-bold">Send Product Inquiry</h2>
          <p className="font-heading font-bold text-[15px]">Your Contact Information</p>

          {/* Name */}
          <div>
            <p className={label}>
              Name <span className="text-red-500">*</span>
            </p>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className={field}
            />
          </div>

          {/* Company */}
          <div>
            <p className={label}>
              Company Name <span className="text-red-500">*</span>
            </p>
            <input
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Enter your company name"
              className={field}
            />
          </div>

          {/* Email */}
          <div>
            <p className={label}>
              Email <span className="text-red-500">*</span>
            </p>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@company.com"
              className={field}
            />
          </div>

          {/* Mobile */}
          <div>
            <p className={label}>
              Mobile Number <span className="text-red-500">*</span>
            </p>
            <div className="flex gap-2">
              <div className="relative shrink-0">
                <select
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value)}
                  className={cn(field, "appearance-none pr-8 w-auto")}
                >
                  {PREFIXES.map((p) => (
                    <option key={p.code} value={p.code}>{p.label}</option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                />
              </div>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter mobile number"
                className={cn(field, "flex-1")}
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
              {error}
            </p>
          )}

          {/* CTA */}
          <button
            type="submit"
            disabled={sending}
            className="w-full bg-dark text-white font-semibold py-4 rounded-xl hover:bg-dark/85 transition-all text-sm mt-2 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {sending ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : "Submit Inquiry"}
          </button>
        </div>
      </form>
    </Overlay>
  );
}

function Overlay({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-md bg-background rounded-2xl shadow-2xl max-h-[92vh] overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
