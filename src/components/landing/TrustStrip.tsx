import { Icon } from "./Icon";

export function TrustStrip() {
  return (
    <section className="border-y border-white/[0.08] bg-surface/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 p-2 rounded-lg bg-bgBase border border-white/[0.08] text-brand shrink-0">
              <Icon name="shield-check" className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-textPrimary">
                Meta Tech Provider Oficial
              </p>
              <p className="font-mono text-[11px] text-textMuted mt-0.5">
                Integración directa sobre WhatsApp Cloud API
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 p-2 rounded-lg bg-bgBase border border-white/[0.08] text-brand shrink-0">
              <Icon name="zap" className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-textPrimary">
                Conexión guiada (Embedded Signup)
              </p>
              <p className="font-mono text-[11px] text-textMuted mt-0.5">
                Tu línea comercial oficial conectada en minutos
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 p-2 rounded-lg bg-bgBase border border-white/[0.08] text-brand shrink-0">
              <Icon name="lock" className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-textPrimary">
                Aislamiento multiempresa
              </p>
              <p className="font-mono text-[11px] text-textMuted mt-0.5">
                Datos, clientes y credenciales separados por negocio
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 p-2 rounded-lg bg-bgBase border border-white/[0.08] text-brand shrink-0">
              <Icon name="sliders-horizontal" className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-textPrimary">
                Reglas Meta Octubre 2026
              </p>
              <p className="font-mono text-[11px] text-textMuted mt-0.5">
                Control de consumo y consolidación de respuestas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
