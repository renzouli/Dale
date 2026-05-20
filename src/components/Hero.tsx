export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* soft pastel background blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-pink-200/50 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-amber-100/60 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">
        <div className="space-y-7 animate-fadeup">
          <span className="inline-flex items-center gap-2 bg-white/70 backdrop-blur px-4 py-2 rounded-full text-xs tracking-widest uppercase text-rose-500 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
            Estilismo profesional
          </span>

          <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] text-rose-950">
            Realza tu
            <span className="block italic bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              belleza natural
            </span>
          </h1>

          <p className="text-rose-900/70 text-lg max-w-md leading-relaxed">
            Tratamientos capilares de lujo, color profesional y diseño de mirada
            en un espacio pensado para consentirte. Tu mejor versión te espera.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#servicios"
              className="bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500 text-white px-7 py-3.5 rounded-full shadow-lg shadow-pink-200 hover:shadow-pink-300 transition-all"
            >
              Ver servicios
            </a>
            <a
              href="#contacto"
              className="bg-white/80 backdrop-blur border border-rose-200 hover:border-rose-300 text-rose-700 px-7 py-3.5 rounded-full hover:bg-white transition-all"
            >
              Reservar cita
            </a>
          </div>

          <div className="flex items-center gap-8 pt-6">
            <div>
              <p className="font-serif text-3xl text-rose-700">+8</p>
              <p className="text-xs uppercase tracking-widest text-rose-400">
                Años de experiencia
              </p>
            </div>
            <div className="w-px h-10 bg-rose-200" />
            <div>
              <p className="font-serif text-3xl text-rose-700">+1k</p>
              <p className="text-xs uppercase tracking-widest text-rose-400">
                Clientas felices
              </p>
            </div>
            <div className="w-px h-10 bg-rose-200" />
            <div>
              <p className="font-serif text-3xl text-rose-700">★ 4.9</p>
              <p className="text-xs uppercase tracking-widest text-rose-400">
                Calificación
              </p>
            </div>
          </div>
        </div>

        {/* visual side */}
        <div className="relative h-[520px] hidden md:block">
          <div className="absolute top-0 right-10 w-64 h-80 rounded-[3rem] bg-gradient-to-br from-pink-200 via-rose-200 to-purple-200 shadow-2xl shadow-pink-200 animate-float overflow-hidden">
            <img
              src="/images/hero-hair.jpg"
              alt="estilista"
              className="w-full h-full object-cover"
            />
          </div>
          <div
            className="absolute bottom-0 left-0 w-72 h-96 rounded-[3rem] bg-gradient-to-br from-amber-100 via-pink-100 to-rose-200 shadow-2xl shadow-rose-200 animate-float overflow-hidden"
            style={{ animationDelay: "1.5s" }}
          >
            <img
              src="/images/lashes-brows.jpg"
              alt="cabello"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-1/2 right-0 -translate-y-1/2 bg-white/90 backdrop-blur rounded-2xl shadow-xl shadow-pink-100 px-5 py-4 flex items-center gap-3 animate-float" style={{ animationDelay: "0.7s" }}>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-300 to-pink-400 flex items-center justify-center text-white text-xl">
              ✨
            </div>
            <div>
              <p className="font-serif text-rose-900 font-semibold">Tinte Premium</p>
              <p className="text-xs text-rose-400">Desde S/ 80</p>
            </div>
          </div>
          <div
            className="absolute bottom-10 right-0 bg-white/90 backdrop-blur rounded-2xl shadow-xl shadow-pink-100 px-5 py-4 flex items-center gap-3 animate-float"
            style={{ animationDelay: "2s" }}
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-300 to-violet-400 flex items-center justify-center text-white text-xl">
              👁️
            </div>
            <div>
              <p className="font-serif text-rose-900 font-semibold">Mirada Perfecta</p>
              <p className="text-xs text-rose-400">Desde S/ 30</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
