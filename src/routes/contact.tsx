import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — G&W Agro Impex" },
      {
        name: "description",
        content:
          "Contact G&W Agro Impex in Mumbai, India for agriculture machinery export enquiries.",
      },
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
        <img
          src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1600&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark/65" />
        <div className="relative z-10">
          <p className="text-sm tracking-widest text-white/80">
            <Link to="/" className="hover:text-accent">
              HOME
            </Link>{" "}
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
              Mumbai, India, serving 20+ countries.
            </p>
          </div>
          <div className="bg-olive text-white rounded-xl p-8">
            <h3 className="font-heading tracking-widest uppercase text-3xl mb-4">Contact</h3>
            <p className="leading-relaxed">
              +91 9172521536/ admin@gwagroimpex.com / Mon–Sat: 9:00 AM – 6:00 PM IST
            </p>
          </div>
          <div className="bg-accent text-dark rounded-xl p-8">
            <h3 className="font-heading tracking-widest uppercase text-3xl mb-4">Address</h3>
            <p className="leading-relaxed">
              AHM MD 70, Amdabad phata, Amdabad( Shirur), Maharashtra 412210, India
            </p>
          </div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="bg-muted">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="min-h-[400px] bg-primary/10 grid place-items-center text-primary">
            <div className="text-center">
              <MapPin size={56} className="mx-auto mb-3" />
              <p className="font-heading text-2xl font-semibold">Our Location</p>
              <p className="text-muted-foreground">Amdabad( Shirur), India</p>
            </div>
          </div>
          <div className="p-10 md:p-16 bg-background">
            <p className="text-accent font-heading tracking-widest uppercase text-xs">Contact Us</p>
            <h2 className="font-heading text-4xl font-bold mb-8">Write a Message</h2>
            {submitted ? (
              <div className="bg-primary/10 border border-primary text-primary p-6 rounded-md">
                Thank you! We'll contact you within 24 hours.
              </div>
            ) : (
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Name"
                    className="border border-border rounded-md px-4 py-3 focus:outline-none focus:border-primary"
                  />
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Email"
                    className="border border-border rounded-md px-4 py-3 focus:outline-none focus:border-primary"
                  />
                </div>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Message"
                  className="w-full border border-border rounded-md px-4 py-3 focus:outline-none focus:border-primary"
                />
                <button className="bg-primary text-white font-semibold px-7 py-3 rounded-md hover:bg-primary/90 transition-all">
                  Send a Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
