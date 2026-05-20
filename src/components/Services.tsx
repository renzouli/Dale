import { useState } from "react";
import { categories } from "../data/services";

export default function Services() {
  const [active, setActive] = useState(categories[0].id);
  const current = categories.find((c) => c.id === active)!;

  return (
    <section id="servicios" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50/50 via-pink-50/30 to-transparent -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-rose-400">
            Nuestros servicios
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-rose-950">
            Tratamientos & <span className="italic text-rose-400">precios</span>
          </h2>
          <p className="text-rose-900/60">
            Descubre nuestro menú de servicios diseñados para realzar tu belleza.
            Todos los tratamientos incluyen lavado y diagnóstico capilar.
          </p>
        </div>

        {/* category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`px-5 py-2.5 rounded-full text-sm transition-all border ${
                active === c.id
                  ? "bg-gradient-to-r from-rose-300 to-pink-300 text-white border-transparent shadow-md shadow-pink-200"
                  : "bg-white/70 text-rose-700 border-rose-100 hover:border-rose-300 hover:bg-white"
              }`}
            >
              <span className="mr-2">{c.icon}</span>
              {c.title}
            </button>
          ))}
        </div>

        {/* category panel */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div
            className={`lg:col-span-1 bg-gradient-to-br ${current.accent} rounded-3xl p-8 relative overflow-hidden min-h-[280px] flex flex-col justify-between shadow-lg shadow-rose-100`}
          >
            <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full bg-white/30 blur-2xl" />
            <div className="absolute top-4 right-4 text-6xl opacity-30">
              {current.icon}
            </div>
            <div className="relative z-10">
              <p className="text-xs uppercase tracking-[0.3em] text-rose-700/70">
                Categoría
              </p>
              <h3 className="font-serif text-4xl text-rose-950 mt-2">
                {current.title}
              </h3>
              <p className="text-rose-900/70 mt-3">{current.subtitle}</p>
            </div>
            <div className="relative z-10 pt-6">
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 bg-white/90 backdrop-blur text-rose-700 px-5 py-2.5 rounded-full text-sm hover:bg-white transition-all"
              >
                Reservar este servicio →
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {current.items.map((item, idx) => (
              <div
                key={item.name}
                className="group bg-white border border-rose-100 rounded-2xl p-6 hover:shadow-xl hover:shadow-pink-100 hover:-translate-y-1 transition-all animate-fadeup"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h4 className="font-serif text-xl text-rose-950 leading-tight">
                    {item.name}
                  </h4>
                  <span className="font-serif text-2xl bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
                {item.description && (
                  <p className="text-sm text-rose-700/60 leading-relaxed">
                    {item.description}
                  </p>
                )}
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-rose-50">
                  <span className="text-xs text-rose-400 uppercase tracking-widest">
                    {current.title}
                  </span>
                  <span className="text-rose-300 group-hover:text-rose-500 group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* full price list summary */}
        <div className="mt-20 bg-white/70 backdrop-blur border border-rose-100 rounded-3xl p-8 md:p-12 shadow-lg shadow-pink-50">
          <div className="text-center mb-8">
            <h3 className="font-serif text-3xl text-rose-950">
              Lista completa de precios
            </h3>
            <p className="text-rose-700/60 text-sm mt-2">
              Todos nuestros servicios en un vistazo
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-2">
            {categories.flatMap((c) =>
              c.items.map((it) => (
                <div
                  key={c.id + it.name}
                  className="flex items-baseline justify-between py-3 border-b border-dashed border-rose-100"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{c.icon}</span>
                    <span className="text-rose-900">{it.name}</span>
                  </div>
                  <span className="font-serif text-lg text-rose-600 font-semibold whitespace-nowrap">
                    {it.price}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
