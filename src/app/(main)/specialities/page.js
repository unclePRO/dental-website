export default function SpecialitiesPage() {
  const specialities = [
    { name: "Dental Implants", desc: "Permanent, natural-looking replacements for missing teeth using premium titanium fixtures." },
    { name: "Invisalign & Orthodontics", desc: "Clear, removable aligners for discreet and comfortable bite correction." },
    { name: "Aesthetic Dentistry", desc: "Veneers, whitening, and complete smile makeovers tailored to your facial structure." },
    { name: "Endodontics", desc: "Painless microscopic root canal treatments to save severely infected teeth." },
    { name: "Pediatric Dentistry", desc: "Gentle and preventive care designed specifically for children and adolescents." },
    { name: "Oral Surgery", desc: "Impacted wisdom tooth extraction and advanced surgical procedures in a safe environment." }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 w-full">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 mb-4">
        Specialities
      </h1>
      <p className="text-lg text-zinc-500 mb-16 max-w-2xl">
        Comprehensive dental care under one roof, delivered by specialists utilizing modern, minimally invasive techniques.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {specialities.map((item, idx) => (
          <div key={idx} className="group p-8 rounded-3xl bg-zinc-50/50 hover:bg-zinc-100/50 transition-colors duration-300">
            <h3 className="text-lg font-semibold text-zinc-900 mb-2">{item.name}</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}