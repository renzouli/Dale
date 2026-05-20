export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-rose-50 to-pink-100 pt-16 pb-8 mt-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 via-rose-300 to-purple-300 flex items-center justify-center shadow-md">
              <span className="text-white text-lg font-serif italic">B</span>
            </div>
            <div className="leading-tight">
              <p className="font-serif text-xl text-rose-900 font-semibold">Bella</p>
              <p className="text-[10px] tracking-[0.3em] text-rose-400 uppercase -mt-1">
                Estudio
              </p>
            </div>
          </div>
          <p className="text-rose-900/60 max-w-sm leading-relaxed">
            Un espacio dedicado a realzar tu belleza con técnica, productos premium
            y mucho amor. Te esperamos.
          </p>
        </div>
        <div>
          <p className="font-serif text-rose-950 font-semibold mb-4">
            Servicios
          </p>
          <ul className="space-y-2 text-sm text-rose-900/60">
            <li>Laceados</li>
            <li>Alisados</li>
            <li>Botox capilar</li>
            <li>Color & Tinte</li>
            <li>Mirada perfecta</li>
          </ul>
        </div>
        <div>
          <p className="font-serif text-rose-950 font-semibold mb-4">
            Contacto
          </p>
          <ul className="space-y-2 text-sm text-rose-900/60">
            <li>Av. Belleza 123, Lima</li>
            <li>+51 968 426 108</li>
            <li>hola@bellaestudio.pe</li>
            <li>Lun – Sáb · 9am – 8pm</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-rose-200/60 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-rose-700/60">
        <p>© {new Date().getFullYear()} Bella Estudio. Todos los derechos reservados.</p>
        <p>Hecho con 💗 para nuestras clientas</p>
      </div>
    </footer>
  );
}
