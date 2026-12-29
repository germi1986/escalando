export function Comparison() {
  return (
    <section
      id="comparativa"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 border-t border-white/[0.06] reveal"
    >
      <div className="max-w-3xl mb-10">
        <span className="font-mono text-xs text-brand uppercase tracking-wider">
          TRANSPARENCIA TOTAL
        </span>
        <h2 className="mt-3 text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-textPrimary leading-tight">
          Por qué los negocios nos eligen frente al celular, el bot de Meta o
          los SaaS extranjeros.
        </h2>
      </div>

      <div className="sb-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto focus-visible:outline-offset-[-2px]" tabIndex={0} role="region" aria-label="Tabla comparativa">
          <table className="w-full min-w-[780px] text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] bg-surfaceElevated/70">
                <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-textMuted w-[24%]">
                  Qué evaluás
                </th>
                <th className="py-4 px-4 text-xs font-medium text-textSecondary w-[18%]">
                  WhatsApp en el celular
                </th>
                <th className="py-4 px-4 text-xs font-medium text-textSecondary w-[18%]">
                  Meta Business Agent
                </th>
                <th className="py-4 px-4 text-xs font-medium text-textSecondary w-[20%]">
                  SaaS extranjeros{" "}
                  <span className="block font-mono text-[10px] text-textMuted font-normal mt-0.5">
                    (Kommo, ManyChat, Wati, Botmaker)
                  </span>
                </th>
                <th className="py-4 px-5 text-xs font-semibold text-brand bg-brand/[0.06] border-l border-brand/30 w-[20%]">
                  Escalando Labs
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-xs sm:text-[13px]">
              <tr>
                <td className="py-4 px-5 font-medium text-textPrimary">
                  API Oficial + Multiagente sin perder chats
                </td>
                <td className="py-4 px-4 text-textMuted">
                  No (un teléfono / desorden)
                </td>
                <td className="py-4 px-4 text-textMuted">
                  Limitado (rompe funciones de la app)
                </td>
                <td className="py-4 px-4 text-textSecondary">Sí</td>
                <td className="py-4 px-5 font-medium text-textPrimary bg-brand/[0.04] border-l border-brand/25">
                  Sí (Meta Tech Provider)
                </td>
              </tr>
              <tr>
                <td className="py-4 px-5 font-medium text-textPrimary">
                  Cómo te cobran la plataforma
                </td>
                <td className="py-4 px-4 text-textMuted">
                  $0 (pero perdés ventas)
                </td>
                <td className="py-4 px-4 text-amberWarn">
                  ~$0,04–$0,05 por mensaje en tokens
                </td>
                <td className="py-4 px-4 text-textSecondary">
                  Por cada usuario, por contactos activos o desde USD 149+/mes
                </td>
                <td className="py-4 px-5 font-medium text-brand bg-brand/[0.04] border-l border-brand/25">
                  Tarifa plana simple por empresa
                </td>
              </tr>
              <tr>
                <td className="py-4 px-5 font-medium text-textPrimary">
                  Recargo sobre tarifas de Meta
                </td>
                <td className="py-4 px-4 text-textMuted">N/A</td>
                <td className="py-4 px-4 text-amberWarn">
                  Cobro por tokens incluso en anuncios
                </td>
                <td className="py-4 px-4 text-textSecondary">
                  Algunos cobran fee por HSM / setup
                </td>
                <td className="py-4 px-5 font-medium text-textPrimary bg-brand/[0.04] border-l border-brand/25">
                  0% (pagás directo a Meta)
                </td>
              </tr>
              <tr>
                <td className="py-4 px-5 font-medium text-textPrimary">
                  Optimización de burbujas (Oct 2026)
                </td>
                <td className="py-4 px-4 text-textMuted">
                  No (envíos manuales sueltos)
                </td>
                <td className="py-4 px-4 text-textMuted">No</td>
                <td className="py-4 px-4 text-textMuted">No por defecto</td>
                <td className="py-4 px-5 font-medium text-brand bg-brand/[0.04] border-l border-brand/25">
                  Sí (respuestas consolidadas)
                </td>
              </tr>
              <tr>
                <td className="py-4 px-5 font-medium text-textPrimary">
                  Apto para Salud, Clínicas y Finanzas
                </td>
                <td className="py-4 px-4 text-textSecondary">Sí (manual)</td>
                <td className="py-4 px-4 text-danger font-medium">
                  No (prohibido por Meta)
                </td>
                <td className="py-4 px-4 text-textSecondary">Sí</td>
                <td className="py-4 px-5 font-medium text-textPrimary bg-brand/[0.04] border-l border-brand/25">
                  Sí (IA acotada + reglas)
                </td>
              </tr>
              <tr>
                <td className="py-4 px-5 font-medium text-textPrimary">
                  Campañas segmentadas con bajas automáticas
                </td>
                <td className="py-4 px-4 text-danger">
                  Listas limitadas (solo si te agendaron + riesgo de bloqueo)
                </td>
                <td className="py-4 px-4 text-textMuted">
                  No (puede afectar las listas de difusión)
                </td>
                <td className="py-4 px-4 text-textSecondary">
                  En planes altos / con extras
                </td>
                <td className="py-4 px-5 font-medium text-textPrimary bg-brand/[0.04] border-l border-brand/25">
                  Incluido
                </td>
              </tr>
              <tr>
                <td className="py-4 px-5 font-medium text-textPrimary">
                  Soporte directo en español (LATAM)
                </td>
                <td className="py-4 px-4 text-textMuted">No</td>
                <td className="py-4 px-4 text-textMuted">No</td>
                <td className="py-4 px-4 text-textMuted">
                  Tickets en inglés o planes Enterprise
                </td>
                <td className="py-4 px-5 font-medium text-brand bg-brand/[0.04] border-l border-brand/25">
                  Directo por WhatsApp
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-3 font-mono text-[11px] text-textMuted">
        Comparación basada en documentación y tarifas públicas vigentes al
        cierre de 2026.
      </p>
    </section>
  );
}
