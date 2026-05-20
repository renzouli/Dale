const items = [
  {
    src: "/images/hair-color.jpg",
    label: "Color & Tinte",
    span: "md:row-span-2",
  },
  {
    src: "/images/hero-hair.jpg",
    label: "Laceado Premium",
    span: "",
  },
  {
    src: "/images/lashes-brows.jpg",
    label: "Mirada Perfecta",
    span: "",
  },
  {
    src: "/images/botox-hair.jpg",
    label: "Botox Capilar",
    span: "md:col-span-2",
  },
  {
    src: "/images/gallery-haircut.jpg",
    label: "Alisados y Corte",
    span: "",
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14 space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] text-rose-400">
            Inspiración
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-rose-950">
            Galería de <span className="italic text-rose-400">looks</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[220px] gap-4">
          {items.map((it, i) => (
            <div
              key={i}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer ${it.span}`}
            >
              <img
                src={it.src}
                alt={it.label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 via-rose-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all">
                <p className="text-white font-serif text-lg">{it.label}</p>
                <div className="w-10 h-[2px] bg-pink-200 mt-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
