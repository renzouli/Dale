export type Service = {
  name: string;
  price: string;
  description?: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  accent: string; // tailwind color classes
  items: Service[];
};

export const categories: ServiceCategory[] = [
  {
    id: "laceados",
    title: "Laceados",
    subtitle: "Cabello sedoso y disciplinado por meses",
    icon: "✨",
    accent: "from-pink-100 to-rose-200",
    items: [
      { name: "Laceado Japonés", price: "S/ 250", description: "Tratamiento premium de larga duración" },
      { name: "Laceado Dual", price: "S/ 300", description: "Doble fórmula para máximo control" },
      { name: "Laceado Trial", price: "S/ 350", description: "Triple acción reparadora y alisadora" },
    ],
  },
  {
    id: "alisados",
    title: "Alisados",
    subtitle: "Adiós al frizz, hola al brillo",
    icon: "💎",
    accent: "from-purple-100 to-violet-200",
    items: [
      { name: "Alisado Xtreme", price: "S/ 180", description: "Alisado intenso y duradero" },
      { name: "Alisado Brasilero", price: "S/ 150", description: "Suavidad y movimiento natural" },
    ],
  },
  {
    id: "botox",
    title: "Botox Capilar",
    subtitle: "Restaura, hidrata y rejuvenece",
    icon: "🌸",
    accent: "from-rose-100 to-pink-200",
    items: [
      { name: "Botox Richee", price: "S/ 120", description: "Tratamiento profesional de lujo" },
      { name: "Botox Express", price: "S/ 70 – 80", description: "Hidratación rápida y efectiva" },
    ],
  },
  {
    id: "color",
    title: "Color & Tinte",
    subtitle: "Color que enamora",
    icon: "🎨",
    accent: "from-amber-100 to-orange-200",
    items: [
      { name: "Tinte de Cabello", price: "S/ 80", description: "Incluye cepillado o planchado" },
      { name: "Tinte + Hidratación Express", price: "S/ 100", description: "Incluye cepillado o planchado" },
      { name: "Tinte + Hidratación + Corte", price: "S/ 120", description: "Incluye cepillado o planchado" },
    ],
  },
  {
    id: "mirada",
    title: "Kit Mirada Perfecta",
    subtitle: "Realza tu mirada con magia",
    icon: "👁️",
    accent: "from-teal-100 to-emerald-200",
    items: [
      { name: "K1 · Laminado + Lifting", price: "S/ 60", description: "Cejas perfectas y pestañas elevadas" },
      { name: "K2 · Pigmentación de Cejas + Lifting", price: "S/ 70", description: "Diseño y color profesional" },
      { name: "Depilación Facial", price: "S/ 30", description: "Acabado limpio y delicado" },
      { name: "Pestañas 1×1", price: "S/ 30", description: "Extensiones pelo a pelo" },
    ],
  },
];
