"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Check, Loader2 } from "lucide-react";
import { cn } from "../lib/utils";

const PREFIXES = [
  { code: "+91",  label: "🇮🇳 +91"  },
  { code: "+1",   label: "🇺🇸 +1"   },
  { code: "+44",  label: "🇬🇧 +44"  },
  { code: "+971", label: "🇦🇪 +971" },
  { code: "+966", label: "🇸🇦 +966" },
  { code: "+92",  label: "🇵🇰 +92"  },
  { code: "+880", label: "🇧🇩 +880" },
  { code: "+86",  label: "🇨🇳 +86"  },
  { code: "+49",  label: "🇩🇪 +49"  },
  { code: "+61",  label: "🇦🇺 +61"  },
  { code: "+55",  label: "🇧🇷 +55"  },
  { code: "+27",  label: "🇿🇦 +27"  },
  { code: "+234", label: "🇳🇬 +234" },
  { code: "+254", label: "🇰🇪 +254" },
];

const REASONS = [
  "General Inquiry",
  "Product Inquiry",
  "Bulk Order",
  "Partnership",
  "Support",
];

const field =
  "w-full border border-border rounded-lg px-4 py-3 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary transition-colors";
const lbl = "block text-sm font-semibold text-foreground mb-1.5";

export function ContactContent() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending]     = useState(false);
  const [sendError, setSendError] = useState("");
  const [name, setName]           = useState("");
  const [company, setCompany]     = useState("");
  const [email, setEmail]         = useState("");
  const [prefix, setPrefix]       = useState("+91");
  const [phone, setPhone]         = useState("");
  const [reason, setReason]       = useState("");
  const [message, setMessage]     = useState("");
  const [human, setHuman]         = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[280px] flex items-center justify-center text-white text-center">
        <img
          src="/contact-us-bg.jpg"
          alt="G&W Agro Impex office and contact information"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark/65" />
        <div className="relative z-10">
          <p className="text-sm tracking-widest text-white/80">
            <Link href="/" className="hover:text-accent">HOME</Link>{" "}
            / <span className="text-accent">CONTACT</span>
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold mt-2">Contact</h1>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="bg-primary text-white rounded-xl p-8">
            <h3 className="font-heading tracking-widest uppercase text-3xl mb-4">About</h3>
            <p className="leading-relaxed">
              G&amp;W Agro Impex Pvt. Ltd. is a global agriculture machinery export company based in
              Amdabad, India, serving 20+ countries.
            </p>
          </div>
          <div className="bg-olive text-white rounded-xl p-8">
            <h3 className="font-heading tracking-widest uppercase text-3xl mb-4">Contact</h3>
            <p className="leading-relaxed">
              +91 9172521536 / admin@gwagroimpex.com / Mon–Sat: 9:00 AM – 6:00 PM IST
            </p>
          </div>
          <div className="bg-accent text-dark rounded-xl p-8">
            <h3 className="font-heading tracking-widest uppercase text-3xl mb-4">Address</h3>
            <p className="leading-relaxed">
              AHM MD 70, Amdabad phata, Amdabad (Shirur), Maharashtra 412210, India
            </p>
          </div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="bg-muted">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Google Maps embed */}
          <div className="relative min-h-[500px] lg:min-h-full">
            <iframe
              title="G&W Agro Impex Location"
              src="https://maps.google.com/maps?q=18.839812,74.272280&z=15&output=embed"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Form panel */}
          <div className="p-8 md:p-12 bg-background">
            <p className="text-accent font-heading tracking-[0.3em] uppercase text-xs mb-2">Get in Touch</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">Contact Us</h2>

            {submitted ? (
              <div className="bg-primary/8 border border-primary/30 rounded-xl p-8 text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-full grid place-items-center mx-auto mb-4">
                  <Check size={24} className="text-primary" />
                </div>
                <h3 className="font-heading text-xl font-bold mb-2">Message Sent!</h3>
                <p className="text-muted-foreground text-sm">
                  Thank you, <span className="font-semibold text-foreground">{name}</span>.
                  We'll get back to you within 24–48 hours.
                </p>
              </div>
            ) : (
              <form
                className="space-y-5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!human) return;
                  setSending(true);
                  setSendError("");
                  try {
                    const res = await fetch("/api/inquiries/contact", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ name, company, email, phonePrefix: prefix, phone, reason, message }),
                    });
                    if (!res.ok) {
                      const json = await res.json().catch(() => ({}));
                      throw new Error((json as { error?: string }).error ?? "Failed to send");
                    }
                    setSubmitted(true);
                  } catch (err) {
                    setSendError(err instanceof Error ? err.message : "Failed to send. Please try again.");
                  } finally {
                    setSending(false);
                  }
                }}
              >
                {/* Name */}
                <div>
                  <label className={lbl}>
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Full Name"
                    className={field}
                  />
                </div>

                {/* Company */}
                <div>
                  <label className={lbl}>
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your company name"
                    className={field}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className={lbl}>
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className={field}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className={lbl}>
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    <div className="relative shrink-0">
                      <select
                        value={prefix}
                        onChange={(e) => setPrefix(e.target.value)}
                        className={cn(field, "appearance-none pr-7 w-auto")}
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
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Mobile Number"
                      className={cn(field, "flex-1")}
                    />
                  </div>
                </div>

                {/* Reason for Inquiry */}
                <div>
                  <label className={lbl}>
                    Reason for Inquiry <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className={cn(field, "appearance-none pr-9")}
                    >
                      <option value="">Select a reason</option>
                      {REASONS.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                    <ChevronDown
                      size={15}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className={lbl}>
                    Message / Requirement Details <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Please provide details about your inquiry..."
                    className={cn(field, "resize-y")}
                  />
                </div>

                {/* Human check */}
                <div
                  className={cn(
                    "flex items-center gap-4 border rounded-xl px-5 py-4 bg-muted/50 transition-colors select-none cursor-pointer w-fit",
                    human ? "border-primary/40" : "border-border"
                  )}
                  onClick={() => setHuman(!human)}
                  role="checkbox"
                  aria-checked={human}
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") setHuman(!human); }}
                >
                  <div
                    className={cn(
                      "w-6 h-6 rounded border-2 flex items-center justify-center transition-all shrink-0",
                      human
                        ? "bg-primary border-primary"
                        : "border-border bg-background"
                    )}
                  >
                    {human && <Check size={14} className="text-white" strokeWidth={3} />}
                  </div>
                  <span className="text-sm font-medium">I'm not a robot</span>
                  <div className="ml-4 text-right shrink-0">
                    <div className="text-2xl leading-none">🤖</div>
                    <p className="text-[9px] text-muted-foreground mt-0.5 leading-tight">
                      reCAPTCHA<br />Privacy · Terms
                    </p>
                  </div>
                </div>

                {/* Error */}
                {sendError && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                    {sendError}
                  </p>
                )}

                {/* Submit */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={!human || sending}
                    className={cn(
                      "w-full font-semibold py-4 rounded-xl text-sm transition-all flex items-center justify-center gap-2",
                      human && !sending
                        ? "bg-dark text-white hover:bg-dark/85"
                        : "bg-dark/40 text-white/60 cursor-not-allowed"
                    )}
                  >
                    {sending
                      ? <><Loader2 size={16} className="animate-spin" /> Sending…</>
                      : "Send Message"}
                  </button>
                  <p className="text-center text-xs text-muted-foreground mt-3">
                    Average response time: 24–48 hours
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
