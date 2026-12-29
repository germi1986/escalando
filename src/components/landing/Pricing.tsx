import { Icon } from "./Icon";
import { whatsappLink } from "../../lib/landing-config";

export function Pricing() {
  return (
    <section
      id="planes"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 border-t border-white/[0.06] reveal"
    >
      <div className="max-w-2xl mx-auto text-center mb-14">
        <span className="font-mono text-xs text-brand uppercase tracking-wider">
          PRECIOS CLAROS
        </span>
        <h2 className="mt-3 text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-textPrimary leading-tight">
          Tres planes. Tarifa plana por empresa, sin castigos por crecer.
        </h2>
        <p className="mt-4 text-textSecondary text-base">
          No te cobramos extra cada vez que te escribe un cliente nuevo ni te
          sumamos recargos ocultos sobre los mensajes de Meta. Elegís tu plan,
          conectás tu línea oficial y empezás.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <div className="sb-card rounded-xl p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-textPrimary">
                Inicial
              </h3>
              <span className="font-mono text-[11px] text-textMuted">
                Para empezar ordenado
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="font-mono text-4xl font-semibold tracking-tight text-textPrimary">
                USD 49
              </span>
              <span className="font-mono text-xs text-textMuted">/mes</span>
            </div>
            <p className="mt-3 text-xs text-textSecondary leading-relaxed">
              Comercios que quieren ordenar su WhatsApp oficial y empezar a
              responder rápido.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-textSecondary border-t border-white/[0.08] pt-6">
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                1 línea WhatsApp oficial
              </li>
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                Hasta 2 agentes
              </li>
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                CRM ilimitado (sin cobro por contacto)
              </li>
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                Hasta 2.000 respuestas de IA / mes
              </li>
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                Campañas con plantillas básicas
              </li>
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                <span>
                  Instagram DM{" "}
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-textMuted ml-1">
                    Próximamente
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                Soporte WhatsApp en horario comercial
              </li>
            </ul>
          </div>

          <a
            href={whatsappLink(
              "Hola, me interesa el Plan Inicial (USD 49/mes) de Escalando Labs.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-surfaceElevated hover:bg-white/[0.08] border border-white/[0.12] text-textPrimary font-medium text-sm transition-colors"
          >
            Elegir Plan Inicial
          </a>
        </div>

        <div className="border-beam-wrapper shadow-[0_0_45px_rgba(62,207,142,0.12)]">
          <div className="border-beam-inner p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-textPrimary">
                  Crecimiento
                </h3>
                <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-brand/15 text-brand border border-brand/35">
                  Más elegido
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="font-mono text-4xl font-semibold tracking-tight text-brand">
                  USD 89
                </span>
                <span className="font-mono text-xs text-textMuted">/mes</span>
              </div>
              <p className="mt-3 text-xs text-textSecondary leading-relaxed">
                Negocios con volumen diario que buscan IA comercial + reactivar
                su base de clientes.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-textPrimary border-t border-white/[0.08] pt-6">
                <li className="flex items-start gap-2.5">
                  <Icon
                    name="check"
                    className="w-4 h-4 text-brand mt-0.5 shrink-0"
                  />{" "}
                  1 línea WhatsApp oficial
                </li>
                <li className="flex items-start gap-2.5">
                  <Icon
                    name="check"
                    className="w-4 h-4 text-brand mt-0.5 shrink-0"
                  />{" "}
                  Hasta 5 agentes
                </li>
                <li className="flex items-start gap-2.5">
                  <Icon
                    name="check"
                    className="w-4 h-4 text-brand mt-0.5 shrink-0"
                  />{" "}
                  CRM ilimitado (sin cobro por contacto)
                </li>
                <li className="flex items-start gap-2.5">
                  <Icon
                    name="check"
                    className="w-4 h-4 text-brand mt-0.5 shrink-0"
                  />{" "}
                  Hasta 5.000 respuestas de IA / mes (consolidación + derivación)
                </li>
                <li className="flex items-start gap-2.5">
                  <Icon
                    name="check"
                    className="w-4 h-4 text-brand mt-0.5 shrink-0"
                  />{" "}
                  Campañas completas con variables y segmentos
                </li>
                <li className="flex items-start gap-2.5">
                  <Icon
                    name="check"
                    className="w-4 h-4 text-brand mt-0.5 shrink-0"
                  />{" "}
                  <span>
                    Instagram DM{" "}
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-brand/10 text-brand ml-1">
                      Próximamente
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Icon
                    name="check"
                    className="w-4 h-4 text-brand mt-0.5 shrink-0"
                  />{" "}
                  Soporte WhatsApp prioritario + puesta en marcha guiada
                </li>
              </ul>
            </div>

            <a
              href={whatsappLink(
                "Hola, me interesa el Plan Crecimiento (USD 89/mes) de Escalando Labs.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-brand hover:bg-brandHover text-[#07150E] font-semibold text-sm transition-colors"
            >
              Empezar con Crecimiento
            </a>
          </div>
        </div>

        <div className="sb-card rounded-xl p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-textPrimary">Escala</h3>
              <span className="font-mono text-[11px] text-textMuted">
                Equipos y multi-sucursal
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="font-mono text-4xl font-semibold tracking-tight text-textPrimary">
                USD 169
              </span>
              <span className="font-mono text-xs text-textMuted">/mes</span>
            </div>
            <p className="mt-3 text-xs text-textSecondary leading-relaxed">
              Equipos comerciales, clínicas o multi-sucursal con alto flujo y
              campañas frecuentes.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-textSecondary border-t border-white/[0.08] pt-6">
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                Hasta 3 líneas WhatsApp oficiales
              </li>
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                Hasta 15 agentes
              </li>
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                CRM ilimitado (sin cobro por contacto)
              </li>
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                Hasta 15.000 respuestas de IA / mes (prioritario + flujos a medida)
              </li>
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                Campañas avanzadas + soporte de estrategia
              </li>
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                <span>
                  Instagram DM{" "}
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/[0.06] text-textMuted ml-1">
                    Próximamente
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className="w-4 h-4 text-brand mt-0.5 shrink-0"
                />{" "}
                Acompañamiento dedicado
              </li>
            </ul>
          </div>

          <a
            href={whatsappLink(
              "Hola, me interesa el Plan Escala (USD 169/mes) de Escalando Labs.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-surfaceElevated hover:bg-white/[0.08] border border-white/[0.12] text-textPrimary font-medium text-sm transition-colors"
          >
            Consultar Plan Escala
          </a>
        </div>
      </div>

      <div className="mt-8 p-4 rounded-xl bg-surface border border-white/[0.08] text-center font-mono text-xs text-textSecondary">
        <span className="text-brand">✓</span> Sin contratos de permanencia ·
        <span className="text-brand">✓</span> 0% comisión sobre mensajes de Meta
        (mantenés tus 1.000 mensajes gratis/mes por línea) ·
        <span className="text-brand">✓</span> Puesta en marcha asistida por
        WhatsApp.
        <p>Respuestas manuales de tu equipo desde la bandeja: ilimitadas en todos los planes.</p>
      </div>
    </section>
  );
}
