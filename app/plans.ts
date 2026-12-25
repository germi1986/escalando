export type Plan = {
  name: string;
  /** Precio mensual en dólares. */
  price: number;
  audience: string;
  features: string[];
};

/** Los planes que se muestran en la portada, del más chico al más grande. */
export const plans: Plan[] = [
  {
    name: "Inicial",
    price: 50,
    audience: "Para el negocio que arranca.",
    features: ["1.000 mensajes de clientes con IA", "3 usuarios", "Panel, catálogo y clientes"],
  },
  {
    name: "Crecimiento",
    price: 99,
    audience: "Para el negocio con equipo y más pedidos.",
    features: [
      "3.000 mensajes de clientes con IA",
      "8 usuarios",
      "Panel, catálogo y clientes",
      "Campañas, próximamente",
    ],
  },
  {
    name: "Pro",
    price: 199,
    audience: "Para el negocio con mucho volumen.",
    features: [
      "10.000 mensajes de clientes con IA",
      "20 usuarios",
      "Panel, catálogo y clientes",
      "Campañas, próximamente",
      "Soporte prioritario",
      "Hacemos la carga inicial por vos",
    ],
  },
];
