const brands = ["KUBOTA", "MAHINDRA", "JOHN DEERE", "SONALIKA", "EICHER"];

export function PartnerMarquee() {
  const items = [...brands, ...brands];
  return (
    <section className="bg-muted py-10 overflow-hidden border-y border-border">
      <div className="flex animate-marquee whitespace-nowrap gap-6">
        {items.map((b, i) => (
          <span
            key={i}
            className="px-8 py-3 border border-border rounded-full bg-background font-heading tracking-widest text-foreground/70"
          >
            {b}
          </span>
        ))}
      </div>
    </section>
  );
}
