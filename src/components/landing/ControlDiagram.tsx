import { Icon } from "./Icon";

export function ControlDiagram() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 border-t border-white/[0.06] reveal">
      <div className="max-w-3xl mb-12">
        <span className="font-mono text-xs text-brand uppercase tracking-wider">
          CONTROL DETERMINISTA
        </span>
        <h2 className="mt-3 text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-textPrimary leading-tight">
          El mayor miedo con la IA es que diga cualquier cosa. Por eso la
          blindamos antes de responder.
        </h2>
        <p className="mt-4 text-textSecondary text-base leading-relaxed">
          A diferencia de los bots genéricos que dejan todo librado al azar de
          un prompt, cada mensaje en Escalando Labs atraviesa filtros
          deterministas antes de gastar un centavo en IA o enviar una respuesta:
        </p>
      </div>

      <div className="sb-card rounded-xl p-6 sm:p-8 relative overflow-hidden">
        <svg
          className="hidden lg:block absolute inset-x-8 top-1/2 -translate-y-1/2 w-[calc(100%-4rem)] h-6 pointer-events-none z-0"
          viewBox="0 0 1000 24"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="60"
            y1="12"
            x2="940"
            y2="12"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1.5"
          />
          <line
            x1="60"
            y1="12"
            x2="940"
            y2="12"
            stroke="#3ECF8E"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="beam-flow"
          />
          <line
            x1="60"
            y1="12"
            x2="940"
            y2="12"
            stroke="#3ECF8E"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="beam-flow beam-flow-delay-1"
          />
        </svg>

        <svg
          className="lg:hidden absolute left-1/2 -translate-x-1/2 inset-y-8 w-6 h-[calc(100%-4rem)] pointer-events-none z-0"
          viewBox="0 0 24 600"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="12"
            y1="20"
            x2="12"
            y2="580"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1.5"
          />
          <line
            x1="12"
            y1="20"
            x2="12"
            y2="580"
            stroke="#3ECF8E"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="beam-flow"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-5">
          <div className="p-4 rounded-xl bg-bgBase border border-white/[0.10] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.06] text-textSecondary">
                01 · ENTRADA
              </span>
              <Icon
                name="message-square"
                className="w-4 h-4 text-textSecondary"
              />
            </div>
            <h3 className="text-sm font-semibold text-textPrimary">
              Mensaje entrante (WhatsApp)
            </h3>
            <p className="mt-1.5 text-xs text-textMuted">
              Texto, consulta de precio, audio o respuesta a campaña oficial.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bgBase border border-white/[0.10] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-brand/10 text-brand border border-brand/25">
                02 · COSTO $0
              </span>
              <Icon name="shield-alert" className="w-4 h-4 text-brand" />
            </div>
            <h3 className="text-sm font-semibold text-textPrimary">
              Compuertas de costo $0
            </h3>
            <p className="mt-1.5 font-mono text-[11px] text-textMuted">
              ¿Pide humano? · ¿Baja? · ¿Fuera de alcance?
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bgBase border border-white/[0.10] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-brand/10 text-brand border border-brand/25">
                03 · DETERMINISTA
              </span>
              <Icon name="cpu" className="w-4 h-4 text-brand" />
            </div>
            <h3 className="text-sm font-semibold text-textPrimary">
              Motor de reglas por código
            </h3>
            <p className="mt-1.5 text-xs text-textMuted">
              Precios vigentes, promos activas y fechas exactas validadas fuera
              de la IA.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0F1714] border border-brand/40 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-brand/15 text-brand">
                04 · SALIDA
              </span>
              <Icon name="check-circle" className="w-4 h-4 text-brand" />
            </div>
            <h3 className="text-sm font-semibold text-textPrimary">
              Salida controlada
            </h3>
            <p className="mt-1.5 text-xs text-textSecondary">
              1 burbuja consolidada o derivación inmediata a tu equipo humano.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl bg-surface border border-white/[0.08]">
          <h4 className="text-sm font-semibold text-textPrimary flex items-center gap-2">
            <Icon name="badge-check" className="w-4 h-4 text-brand shrink-0" />
            Cumple las políticas 2026 de Meta
          </h4>
          <p className="mt-2 text-xs text-textSecondary leading-relaxed">
            IA estrictamente comercial y acotada a tu negocio, con salida a un
            agente humano siempre disponible.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-surface border border-white/[0.08]">
          <h4 className="text-sm font-semibold text-textPrimary flex items-center gap-2">
            <Icon name="heart-pulse" className="w-4 h-4 text-brand shrink-0" />
            Sin rubros bloqueados
          </h4>
          <p className="mt-2 text-xs text-textSecondary leading-relaxed">
            Apto para salud, clínicas, finanzas, comercios y gastronomía (rubros
            donde Meta Business Agent está restringido).
          </p>
        </div>

        <div className="p-5 rounded-xl bg-surface border border-white/[0.08]">
          <h4 className="text-sm font-semibold text-textPrimary flex items-center gap-2">
            <Icon name="calculator" className="w-4 h-4 text-brand shrink-0" />
            Cálculos sin alucinaciones
          </h4>
          <p className="mt-2 text-xs text-textSecondary leading-relaxed">
            Las reglas de precios, fechas y promociones se validan por código,
            no &quot;a ojo&quot; por el modelo de lenguaje.
          </p>
        </div>
      </div>
    </section>
  );
}
