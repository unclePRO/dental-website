export default function ClinicPage() {
  const features = [
    { title: "State-of-the-art Technology", description: "Equipped with 3D CBCT scanners and digital impression systems for precision diagnostics." },
    { title: "Sterilization Protocols", description: "Class B autoclaves and strict 4-step sterilization ensuring a 100% sterile environment." },
    { title: "Comfort-First Design", description: "Ambient lighting, noise-canceling headphones, and ergonomic chairs to reduce dental anxiety." }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 w-full">
      <div className="max-w-3xl mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 mb-6">
          Our Clinic
        </h1>
        <p className="text-lg text-zinc-500 leading-relaxed">
          Designed with an uncompromising focus on hygiene, precision, and patient comfort. We have built an environment where advanced medical science meets a calming, premium experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="p-8 bg-white rounded-2xl border border-zinc-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:-translate-y-1 transition-transform duration-300">
            <h3 className="text-xl font-semibold text-zinc-900 mb-3">{feature.title}</h3>
            <p className="text-zinc-500 text-sm leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}