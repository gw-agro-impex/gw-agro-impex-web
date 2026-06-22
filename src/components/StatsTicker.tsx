const stats = [
  { value: "500+", label: "Agriculture Products" },
  { value: "200+", label: "Projects Completed" },
  { value: "1000+", label: "Satisfied Clients" },
  { value: "50+", label: "Expert Partners" },
];

export function StatsTicker() {
  return (
    <section className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-2 md:grid-cols-4 md:divide-x divide-white/10">
        {stats.map((s) => (
          <div key={s.label} className="text-center px-4 py-4">
            <div className="font-heading text-4xl lg:text-5xl font-bold text-accent">{s.value}</div>
            <p className="text-sm text-white/70 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
