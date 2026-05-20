const testimonials = [
  {
    name: "María Fernanda",
    role: "Cliente frecuente",
    text: "El laceado japonés me cambió la vida, mi cabello quedó increíble por meses. Las chicas son súper profesionales.",
    color: "from-pink-100 to-rose-100",
  },
  {
    name: "Lucía Vargas",
    role: "Cliente nueva",
    text: "El kit Mirada Perfecta es maravilloso. Salí con unas cejas y pestañas de revista, súper recomendado.",
    color: "from-purple-100 to-violet-100",
  },
  {
    name: "Carolina Ríos",
    role: "Cliente frecuente",
    text: "Llevo años con ellas para mi tinte y nunca me han fallado. El color queda perfecto y el trato es divino.",
    color: "from-amber-100 to-orange-100",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-rose-50/40 to-transparent -z-10" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14 space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] text-rose-400">
            Testimonios
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-rose-950">
            Nuestras clientas <span className="italic text-rose-400">opinan</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`bg-gradient-to-br ${t.color} rounded-3xl p-8 relative overflow-hidden hover:-translate-y-2 transition-transform shadow-lg shadow-rose-100`}
            >
              <div className="absolute top-4 right-6 font-serif text-7xl text-white/60 leading-none">
                "
              </div>
              <div className="flex items-center gap-1 text-amber-400 mb-4 relative">
                {"★★★★★".split("").map((s, idx) => (
                  <span key={idx}>{s}</span>
                ))}
              </div>
              <p className="text-rose-900/80 leading-relaxed mb-6 relative">
                {t.text}
              </p>
              <div className="flex items-center gap-3 relative">
                <div className="w-11 h-11 rounded-full bg-white/80 flex items-center justify-center font-serif text-rose-700 text-lg">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-serif font-semibold text-rose-950">
                    {t.name}
                  </p>
                  <p className="text-xs text-rose-700/60">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
