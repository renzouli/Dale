export default function About() {
  const features = [
    {
      icon: "🌿",
      title: "Productos Premium",
      desc: "Trabajamos solo con marcas reconocidas como Richee y fórmulas profesionales.",
    },
    {
      icon: "💗",
      title: "Atención Personalizada",
      desc: "Cada clienta recibe un diagnóstico único y un plan a la medida.",
    },
    {
      icon: "✂️",
      title: "Manos Expertas",
      desc: "Más de 8 años perfeccionando técnicas de alisado, color y mirada.",
    },
    {
      icon: "🌸",
      title: "Espacio Acogedor",
      desc: "Un ambiente tranquilo, limpio y lleno de detalles para que te relajes.",
    },
  ];

  return (
    <section id="nosotros" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-purple-100 rounded-full blur-3xl -translate-y-1/2 -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="aspect-[4/5] rounded-[3rem] overflow-hidden bg-gradient-to-br from-pink-200 to-purple-200 shadow-2xl shadow-pink-200">
            <img
              src="/images/salon-interior.jpg"
              alt="Estudio"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 bg-white rounded-3xl p-6 shadow-xl shadow-rose-100 max-w-[220px] border border-rose-50">
            <div className="flex items-center gap-1 text-amber-400 mb-2">
              {"★★★★★".split("").map((s, i) => (
                <span key={i}>{s}</span>
              ))}
            </div>
            <p className="font-serif italic text-rose-900 text-sm leading-snug">
              "Salí enamorada de mi cabello, las chicas son un amor."
            </p>
            <p className="text-xs text-rose-400 mt-2">— Andrea M.</p>
          </div>
          <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-gradient-to-br from-amber-200 to-rose-200 -z-10" />
        </div>

        <div className="space-y-7">
          <span className="text-xs uppercase tracking-[0.3em] text-rose-400">
            Sobre nosotras
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-rose-950 leading-tight">
            Un estudio donde tu cabello
            <span className="italic text-rose-400"> renace</span>
          </h2>
          <p className="text-rose-900/70 leading-relaxed">
            En <span className="font-semibold text-rose-600">Bella Estudio</span> creemos que el cuidado del cabello y la mirada es un ritual de amor propio.
            Combinamos técnica, productos de lujo y un trato cercano para que cada visita sea una experiencia memorable.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white/70 backdrop-blur border border-rose-100 rounded-2xl p-5 hover:shadow-lg hover:shadow-pink-100 hover:-translate-y-1 transition-all"
              >
                <div className="text-2xl mb-2">{f.icon}</div>
                <p className="font-serif text-rose-900 font-semibold mb-1">
                  {f.title}
                </p>
                <p className="text-xs text-rose-700/60 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
