export default function GalleryPage() {
  const images = [
    { id: 1, title: "Clinic Reception", category: "Facility" },
    { id: 2, title: "Operatory Room 1", category: "Facility" },
    { id: 3, title: "Veneer Case Study", category: "Before & After" },
    { id: 4, title: "Implant Placement", category: "Before & After" },
    { id: 5, title: "Sterilization Center", category: "Facility" },
    { id: 6, title: "Invisalign Results", category: "Before & After" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 w-full">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 mb-12">
        Gallery
      </h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img) => (
          <div key={img.id} className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-100 group">
            {/* Image Placeholder - Replace with next/image later */}
            <div className="absolute inset-0 flex items-center justify-center text-zinc-300 text-sm">
              [Image: {img.title}]
            </div>
            
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-zinc-900/0 group-hover:bg-zinc-900/40 transition-colors duration-300 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100">
              <span className="text-white font-medium">{img.title}</span>
              <span className="text-zinc-300 text-xs uppercase tracking-wider mt-1">{img.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}