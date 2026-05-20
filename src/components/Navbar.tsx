import { useState, useEffect } from "react";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-300 via-rose-300 to-purple-300 flex items-center justify-center shadow-md shadow-pink-200 group-hover:scale-110 transition-transform">
            <span className="text-white text-lg font-serif italic">B</span>
          </div>
          <div className="leading-tight">
            <p className="font-serif text-xl text-rose-900 font-semibold">Bella</p>
            <p className="text-[10px] tracking-[0.3em] text-rose-400 uppercase -mt-1">
              Estudio
            </p>
          </div>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-rose-900/80 hover:text-rose-500 transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-rose-400 group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contacto"
          className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-rose-300 to-pink-300 hover:from-rose-400 hover:to-pink-400 text-white text-sm px-5 py-2.5 rounded-full shadow-md shadow-pink-200/60 hover:shadow-pink-300 transition-all"
        >
          Reservar cita
          <span>→</span>
        </a>

        <button
          className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          <span
            className={`w-6 h-[2px] bg-rose-700 transition-all ${
              open ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`w-6 h-[2px] bg-rose-700 transition-all ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-6 h-[2px] bg-rose-700 transition-all ${
              open ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {/* mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 mt-3" : "max-h-0"
        }`}
      >
        <ul className="bg-white/90 backdrop-blur-md mx-6 rounded-2xl px-6 py-4 space-y-3 shadow-lg shadow-pink-100">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-rose-900 hover:text-rose-500 py-1"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="block text-center bg-gradient-to-r from-rose-300 to-pink-300 text-white px-5 py-2.5 rounded-full"
            >
              Reservar cita
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
