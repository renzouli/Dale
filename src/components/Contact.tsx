import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", service: "", date: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", phone: "", service: "", date: "" });
  };

  return (
    <section id="contacto" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-100 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-white/80 backdrop-blur-md rounded-[3rem] shadow-2xl shadow-rose-100 overflow-hidden grid md:grid-cols-2">
          {/* info side */}
          <div className="bg-gradient-to-br from-rose-300 via-pink-300 to-purple-300 p-10 md:p-12 text-white relative overflow-hidden">
            <div className="absolute -bottom-10 -right-10 w-60 h-60 rounded-full bg-white/20 blur-2xl" />
            <div className="absolute top-10 right-10 text-8xl opacity-20">🌸</div>

            <div className="relative">
              <span className="text-xs uppercase tracking-[0.3em] text-white/80">
                Reserva tu cita
              </span>
              <h2 className="font-serif text-4xl md:text-5xl mt-3 leading-tight">
                Estamos para
                <span className="italic block">consentirte</span>
              </h2>
              <p className="text-white/90 mt-4 leading-relaxed">
                Escríbenos por WhatsApp o llena el formulario y nos pondremos en
                contacto contigo para confirmar tu cita.
              </p>

              <div className="space-y-4 mt-10">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-xl">
                    📍
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/70">
                      Ubicación
                    </p>
                    <p className="font-serif text-lg">Av. Belleza 123, Lima</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-xl">
                    📱
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/70">
                      WhatsApp
                    </p>
                    <p className="font-serif text-lg">+51 968 426 108</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-xl">
                    🕒
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/70">
                      Horario
                    </p>
                    <p className="font-serif text-lg">Lun – Sáb · 9am – 8pm</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-10">
                {["📷", "💬", "🎵"].map((s, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-11 h-11 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/30 transition-all"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* form side */}
          <div className="p-10 md:p-12">
            <h3 className="font-serif text-3xl text-rose-950 mb-2">
              Agenda tu cita
            </h3>
            <p className="text-rose-700/60 text-sm mb-8">
              Completa tus datos y te confirmaremos a la brevedad.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-xs uppercase tracking-widest text-rose-400">
                  Nombre completo
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full mt-2 bg-rose-50/60 border border-rose-100 rounded-xl px-4 py-3 outline-none focus:border-rose-300 focus:bg-white transition-all"
                  placeholder="María García"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-rose-400">
                  Teléfono / WhatsApp
                </label>
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full mt-2 bg-rose-50/60 border border-rose-100 rounded-xl px-4 py-3 outline-none focus:border-rose-300 focus:bg-white transition-all"
                  placeholder="+51 999 999 999"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-rose-400">
                  Servicio
                </label>
                <select
                  required
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full mt-2 bg-rose-50/60 border border-rose-100 rounded-xl px-4 py-3 outline-none focus:border-rose-300 focus:bg-white transition-all"
                >
                  <option value="">Selecciona un servicio</option>
                  <option>Laceado Japonés</option>
                  <option>Laceado Dual</option>
                  <option>Laceado Trial</option>
                  <option>Alisado Xtreme</option>
                  <option>Alisado Brasilero</option>
                  <option>Botox Richee</option>
                  <option>Botox Express</option>
                  <option>Tinte de Cabello</option>
                  <option>Tinte + Hidratación Express</option>
                  <option>Tinte + Hidratación + Corte</option>
                  <option>K1 Laminado + Lifting</option>
                  <option>K2 Pigmentación + Lifting</option>
                  <option>Depilación Facial</option>
                  <option>Pestañas 1×1</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-rose-400">
                  Fecha tentativa
                </label>
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full mt-2 bg-rose-50/60 border border-rose-100 rounded-xl px-4 py-3 outline-none focus:border-rose-300 focus:bg-white transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500 text-white py-3.5 rounded-xl shadow-lg shadow-pink-200 hover:shadow-pink-300 transition-all"
              >
                {sent ? "✓ Solicitud enviada" : "Reservar mi cita"}
              </button>
              <p className="text-xs text-rose-400 text-center">
                Te contactaremos en menos de 24 horas
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
