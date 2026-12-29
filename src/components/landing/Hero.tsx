import { HeroStage } from "./HeroStage";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappLink } from "../../lib/landing-config";

export function Hero() {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-16 sm:pb-24">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-white/[0.08] mb-7">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand"></span>
          </span>
          <span className="font-mono text-[11px] sm:text-xs text-textSecondary tracking-tight">
            API Oficial · Meta Tech Provider · Optimizado para tarifas Meta Oct
            2026
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.03em] leading-[1.08] text-textPrimary mb-6">
          Dejá de perder ventas y regalarle dólares a Meta por WhatsApp.
        </h1>

        <p className="text-base sm:text-lg text-textSecondary leading-relaxed max-w-2xl mx-auto mb-8">
          Desde octubre de 2026, improvisar en WhatsApp sale caro: Meta cobra
          los mensajes de servicio por API y los bots mal hechos queman tu
          presupuesto enviando burbujas sueltas. Escalando Labs convierte tu
          WhatsApp oficial en un sistema comercial con IA controlada, bandeja
          multiagente y campañas de reactivación pensadas para{" "}
          <span className="text-textPrimary font-medium">
            vender más gastando menos en Meta
          </span>
          .
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-5">
          <a
            href={whatsappLink(
              "Hola, quiero ver cómo funciona Escalando Labs para mi WhatsApp.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-brand hover:bg-brandHover text-[#07150E] font-semibold text-sm sm:text-[15px] transition-colors shadow-[0_0_24px_rgba(62,207,142,0.18)]"
          >
            <WhatsAppIcon />
            Hablar por WhatsApp
          </a>
          <a
            href="#calculadora"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-surface hover:bg-surfaceElevated border border-white/[0.10] hover:border-white/[0.20] text-textPrimary font-medium text-sm sm:text-[15px] transition-colors"
          >
            Calcular mi costo en Meta ↓
          </a>
        </div>

        <p className="font-mono text-[11px] sm:text-xs text-textMuted">
          Conexión oficial en minutos · Sin recargo sobre tarifas de Meta · Sin
          contratos anuales
        </p>
      </div>

      <HeroStage />
    </section>
  );
}
