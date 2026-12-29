import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappLink } from "../../lib/landing-config";

export function FinalCta() {
  return (
    <div className="mt-20 relative rounded-2xl border border-white/[0.09] bg-surface p-8 sm:p-12 text-center overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[420px] h-[180px] rounded-full bg-brand/15 blur-[80px]"></div>
      <div className="relative z-10 max-w-xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-textPrimary">
          ¿Querés ver cómo quedaría en tu negocio antes de decidir?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-textSecondary leading-relaxed">
          Escribinos directo por WhatsApp. En 10 minutos revisamos tu volumen
          actual, estimamos tu costo real en Meta y te mostramos el panel en
          vivo.
        </p>
        <a
          href={whatsappLink(
            "Hola, quiero ver una demo en vivo de Escalando Labs para mi negocio.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-brand hover:bg-brandHover text-[#07150E] font-semibold text-sm sm:text-base transition-colors shadow-[0_0_28px_rgba(62,207,142,0.22)]"
        >
          <WhatsAppIcon />
          Escribir a Escalando Labs por WhatsApp
        </a>
      </div>
    </div>
  );
}
