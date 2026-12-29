import { Icon } from "./Icon";

export function FeatureBento() {
  return (
    <section
      id="como-funciona"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 border-t border-white/[0.06] reveal"
    >
      <div className="max-w-2xl mb-12">
        <span className="font-mono text-xs text-brand uppercase tracking-wider">
          PLATAFORMA COMERCIAL
        </span>
        <h2 className="mt-3 text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-textPrimary leading-tight">
          No es un bot suelto. Es tu canal de ventas ordenado de punta a punta.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="spotlight-card rounded-xl p-6 md:col-span-2 flex flex-col justify-between">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-brand mb-2.5">
              <Icon name="bot" className="w-3.5 h-3.5" /> IA COMERCIAL ACOTADA
            </div>
            <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-textPrimary">
              Responde en segundos. Nunca inventa precios ni promesas.
            </h3>
            <p className="mt-2 text-sm text-textSecondary leading-relaxed max-w-xl">
              Entrenada exclusivamente con tus productos, horarios y reglas.
              Consolida respuestas para gastar menos en Meta y deriva a tu
              equipo en 1 clic ante pedidos complejos, reclamos o cierres.
            </p>
          </div>

          <div className="rounded-lg bg-bgBase border border-white/[0.07] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2 max-w-md">
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2 py-0.5 rounded bg-brand/10 text-brand border border-brand/25">
                <Icon name="check-circle-2" className="w-3 h-3" /> Precios
                verificados por código
              </div>
              <p className="text-xs text-textSecondary leading-relaxed">
                &quot;Hola Martín, el combo x12 sale{" "}
                <span className="text-textPrimary font-medium">$18.500</span> y
                a Palermo demora 35 min. ¿Lo confirmamos?&quot;
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand/15 border border-brand/35 text-brand font-mono text-[11px]">
              <Icon name="user-check" className="w-3.5 h-3.5" /> Tomar control
              humano
            </span>
          </div>
        </div>

        <div className="spotlight-card rounded-xl p-6 flex flex-col justify-between">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-brand mb-2.5">
              <Icon name="send" className="w-3.5 h-3.5" /> CAMPAÑAS SEGURAS
            </div>
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-textPrimary">
              Rescatá clientes que ya te compraron.
            </h3>
            <p className="mt-2 text-sm text-textSecondary leading-relaxed">
              Enviá promociones oficiales a tu base segmentada con variables
              personalizadas, control de duplicados y bajas automáticas.
              Reactivá a clientes que dieron su consentimiento, sin depender de
              listas de difusión limitadas ni de que te tengan agendado.
            </p>
          </div>

          <div className="rounded-lg bg-bgBase border border-white/[0.07] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-textPrimary">Tanda 250 / 250</span>
              <span className="text-brand">100%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
              <div className="h-full w-full bg-brand rounded-full"></div>
            </div>
            <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
              <span className="px-1.5 py-0.5 rounded bg-surfaceElevated text-textSecondary border border-white/[0.06]">
                &#123;nombre&#125;
              </span>
              <span className="px-1.5 py-0.5 rounded bg-surfaceElevated text-textSecondary border border-white/[0.06]">
                &#123;producto&#125;
              </span>
              <span className="text-textMuted ml-auto">0 dup · Bajas OK</span>
            </div>
          </div>
        </div>

        <div className="spotlight-card rounded-xl p-6 flex flex-col justify-between">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-brand mb-2.5">
              <Icon name="inbox" className="w-3.5 h-3.5" /> BANDEJA MULTIAGENTE
            </div>
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-textPrimary">
              Todo tu equipo en un solo número oficial.
            </h3>
            <p className="mt-2 text-sm text-textSecondary leading-relaxed">
              Olvidate de pasar un celular de mano en mano. Historial completo
              por cliente y estados claros de seguimiento.
            </p>
          </div>

          <div className="rounded-lg bg-bgBase border border-white/[0.07] divide-y divide-white/[0.06] font-mono text-[11px]">
            <div className="px-3 py-2 flex items-center justify-between">
              <span className="text-textPrimary">Lucía P.</span>
              <span className="px-2 py-0.5 rounded bg-brand/15 text-brand text-[10px]">
                Nuevo
              </span>
            </div>
            <div className="px-3 py-2 flex items-center justify-between">
              <span className="text-textPrimary">Estudio Ruiz</span>
              <span className="px-2 py-0.5 rounded bg-white/[0.06] text-textSecondary text-[10px]">
                En seguimiento
              </span>
            </div>
            <div className="px-3 py-2 flex items-center justify-between">
              <span className="text-textPrimary">Carlos M.</span>
              <span className="px-2 py-0.5 rounded bg-amberWarn/15 text-amberWarn text-[10px]">
                Derivado
              </span>
            </div>
          </div>
        </div>

        <div className="spotlight-card rounded-xl p-6 flex flex-col justify-between">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-brand mb-2.5">
              <Icon name="gauge" className="w-3.5 h-3.5" /> CONTROL DE COSTOS
            </div>
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-textPrimary">
              Ves exactamente qué consumís, antes de fin de mes.
            </h3>
            <p className="mt-2 text-sm text-textSecondary leading-relaxed">
              Seguimiento visible del cupo gratis de 1.000 mensajes y
              aprovechamiento de la ventana gratuita de 7 días en anuncios.
            </p>
          </div>

          <div className="rounded-lg bg-bgBase border border-white/[0.07] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-textSecondary">Cupo gratis Meta</span>
              <span className="text-brand font-medium">740 / 1.000</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
              <div className="h-full w-[74%] bg-brand rounded-full"></div>
            </div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2 py-0.5 rounded bg-brand/10 text-brand border border-brand/20">
              Ventana 7 días Ads Click-to-WA: $0
            </div>
          </div>
        </div>

        <div className="spotlight-card rounded-xl p-6 flex flex-col justify-between">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-brand mb-2.5">
              <Icon name="plug-zap" className="w-3.5 h-3.5" /> EMBEDDED SIGNUP
            </div>
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-textPrimary">
              Conectás tu WhatsApp oficial en minutos.
            </h3>
            <p className="mt-2 text-sm text-textSecondary leading-relaxed">
              Como Meta Tech Provider oficial, vinculás tu cuenta desde nuestro
              panel sin trámites eternos ni servidores propios.
            </p>
          </div>

          <div className="rounded-lg bg-bgBase border border-white/[0.07] p-3.5 space-y-2 font-mono text-[11px]">
            <div className="flex items-center gap-2 text-textPrimary">
              <Icon name="check" className="w-3.5 h-3.5 text-brand" /> Cuenta
              Meta verificada
            </div>
            <div className="flex items-center gap-2 text-textPrimary">
              <Icon name="check" className="w-3.5 h-3.5 text-brand" /> Línea
              oficial vinculada
            </div>
            <div className="flex items-center gap-2 text-brand">
              <Icon name="check" className="w-3.5 h-3.5 text-brand" /> Webhook
              activo
            </div>
          </div>
        </div>

        <div className="spotlight-card rounded-xl p-6 md:col-span-3 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-brand mb-2">
              <Icon name="layers" className="w-3.5 h-3.5" /> ECOSISTEMA
              ESCALABLE
            </div>
            <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-textPrimary">
              Arrancá hoy en WhatsApp. Escalá canales sin cambiar de sistema.
            </h3>
            <p className="mt-1.5 text-sm text-textSecondary">
              Una sola base de clientes pensada para sumar tus próximos canales
              de atención comercial sin migraciones traumáticas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 shrink-0">
            <div className="px-4 py-3 rounded-lg bg-bgBase border border-brand/30 flex items-center justify-between sm:flex-col sm:items-start gap-2">
              <span className="text-sm font-medium text-textPrimary">
                WhatsApp Cloud API
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-brand/15 text-brand border border-brand/30">
                Activo
              </span>
            </div>
            <div className="px-4 py-3 rounded-lg bg-bgBase border border-white/[0.08] flex items-center justify-between sm:flex-col sm:items-start gap-2">
              <span className="text-sm font-medium text-textSecondary">
                Instagram DM
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.06] text-textMuted border border-white/[0.08]">
                Próximamente
              </span>
            </div>
            <div className="px-4 py-3 rounded-lg bg-bgBase border border-white/[0.08] flex items-center justify-between sm:flex-col sm:items-start gap-2">
              <span className="text-sm font-medium text-textSecondary">
                WhatsApp Coexistence
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.06] text-textMuted border border-white/[0.08]">
                Próximamente
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
