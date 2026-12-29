import { whatsappLink } from "@/src/lib/landing-config";

const examples = [
  {
    title: "Gastronomía y Delivery",
    pain: "Tenés cientos o miles de clientes que ya te compraron, pero las listas de difusión ya no alcanzan y un día flojo no tenés cómo reactivar pedidos sin arriesgar tu WhatsApp.",
    solution:
      "Enviás una campaña oficial segmentada a clientes que no piden hace 30 días y aceptaron recibir mensajes (sin que necesiten tenerte agendado), la IA responde consultas repetitivas al instante y deriva el cierre a tu equipo.",
  },
  {
    title: "Comercios, Tiendas y Distribuidoras",
    pain: "Te preguntan precios, stock y envíos todo el día, pero atendiendo el mostrador tardás horas en responder y perdés ventas por demora.",
    solution:
      "Tu WhatsApp oficial responde en segundos con tu catálogo y reglas vigentes —sin inventar precios—, guarda cada contacto y te permite avisar de ingresos o promos de forma segura.",
  },
  {
    title: "Clínicas, Consultorios y Servicios",
    pain: "La recepción se colapsa respondiendo siempre lo mismo (horarios, valores, cobertura) y Meta restringe su Business Agent en rubros de salud y finanzas.",
    solution:
      "Ordenás consultas administrativas frecuentes con IA acotada y derivación inmediata a tu equipo humano, sin tratar datos sensibles ni depender de un solo celular.",
  },
];

export function IndustryExamples() {
  return (
    <section
      id="rubros"
      aria-labelledby="rubros-titulo"
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16"
    >
      <div className="max-w-3xl">
        <span className="font-mono text-xs text-brand uppercase tracking-wider">
          CASOS COTIDIANOS
        </span>
        <h2
          id="rubros-titulo"
          className="mt-3 text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-textPrimary leading-tight"
        >
          ¿Te pasa algo de esto en tu negocio hoy?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-textSecondary leading-relaxed">
          Las listas de difusión gratuitas del celular tienen cada vez más
          límites, solo le llegan a quien te agendó y te exponen a bloqueos.
          Mirá cómo se ve el cambio en la práctica:
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {examples.map((example) => (
          <article key={example.title} className="sb-card rounded-xl p-5">
            <span className="inline-flex font-mono text-[11px] px-2 py-0.5 rounded bg-brand/10 text-brand border border-brand/25">
              Ejemplo operativo
            </span>
            <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-textPrimary">
              {example.title}
            </h3>
            <div className="mt-3 space-y-3 text-sm text-textSecondary leading-relaxed">
              <p>
                <span className="block font-medium text-textPrimary">Dolor</span>
                {example.pain}
              </p>
              <p>
                <span className="block font-medium text-brand">
                  Con Escalando Labs
                </span>
                {example.solution}
              </p>
            </div>
          </article>
        ))}
      </div>

      <a
        href={whatsappLink(
          "Hola, vi los ejemplos de Escalando Labs y quiero consultar cómo funcionaría para mi rubro.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-block text-sm font-medium text-brand hover:text-brandHover transition-colors"
      >
        ¿Tu rubro es otro? Contanos por WhatsApp →
      </a>
    </section>
  );
}
