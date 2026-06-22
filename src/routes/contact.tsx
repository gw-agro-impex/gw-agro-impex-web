import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — G&W Agro Impex" },
      { name: "description", content: "Contact G&W Agro Impex in Mumbai, India for agriculture machinery export enquiries." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[280px] flex items-center justify-center text-white text-center">
        <img src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1600&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-dark/65" />
        <div className="relative z-10">
          <p className="text-sm tracking-widest text-white/80"><Link to="/" className="hover:text-accent">HOME</Link> / <span className="text-accent">CONTACT</span></p>
          <h1 className="font-display text-5xl md:text-6xl font-bold mt-2">Contact</h1>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { bg: "bg-primary", title: "About", body: "G&W Agro Impex Pvt. Ltd. is a global agriculture machinery export company based in Mumbai, India, serving 20+ countries." },
            { bg: "bg-olive", title: "Contact", body: "+91 98765 43210 / info@gwagroimpex.com / Mon–Sat: 9:00 AM – 6:00 PM IST" },
            { bg: "bg-accent text-dark", title: "Address", body: "Trade Zone, JNPT Road, Navi Mumbai, Maharashtra 400707, India" },
          ].map(c => (
            <div key={c.title} className={`${c.bg} rounded-xl p-8 text-white`}>
              <h3 className="font-display tracking-widest uppercase text-xs text-3xl mb-4">{c.title}</h3>
              <p className="leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Map + Form */}
      <section className="bg-muted">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="min-h-[400px] bg-primary/10 grid place-items-center text-primary">
            <div className="text-center">
              <MapPin size={56} className="mx-auto mb-3" />
              <p className="font-display text-2xl font-semibold">Our Location</p>
              <p className="text-muted-foreground">Mumbai, India</p>
            </div>
          </div>
          <div className="p-10 md:p-16 bg-background">
            <p className="text-accent font-display tracking-widest uppercase text-xs">Contact Us</p>
            <h2 className="font-display text-4xl font-bold mb-8">Write a Message</h2>
            {submitted ? (
              <div className="bg-primary/10 border border-primary text-primary p-6 rounded-md">
                Thank you! We'll contact you within 24 hours.
              </div>
            ) : (
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Name" className="border border-border rounded-md px-4 py-3 focus:outline-none focus:border-primary" />
                  <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email" className="border border-border rounded-md px-4 py-3 focus:outline-none focus:border-primary" />
                </div>
                <textarea required rows={4} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Message" className="w-full border border-border rounded-md px-4 py-3 focus:outline-none focus:border-primary" />
                <button className="bg-primary text-white font-semibold px-7 py-3 rounded-md hover:bg-primary/90 transition-all">Send a Message</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
