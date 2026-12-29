"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { whatsappLink } from "../../lib/landing-config";

const markets = [
  { code: "AR", name: "Argentina", rate: 0.026 },
  { code: "PE", name: "Perú", rate: 0.03 },
  { code: "CL", name: "Chile", rate: 0.02 },
  { code: "RL", name: "Resto LATAM", rate: 0.0113 },
  { code: "MX", name: "México", rate: 0.0085 },
  { code: "BR", name: "Brasil", rate: 0.0068 },
  { code: "CO", name: "Colombia", rate: 0.0008 },
] as const;

const monthlyFreeMessages = 1_000;
const metaAgentRate = 0.045;
const integer = new Intl.NumberFormat("es-AR");

const plans = [
  { name: "Inicial", price: 49, maxResponses: 2_000 },
  { name: "Crecimiento", price: 89, maxResponses: 5_000 },
  { name: "Escala", price: 169, maxResponses: 15_000 },
] as const;

function formatUSD(value: number, decimals: number) {
  return (
    "USD " +
    value.toLocaleString("es-AR", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  );
}

function CostTicker({
  id,
  className,
  value,
  decimals = 2,
  suffix = "",
}: {
  id: string;
  className: string;
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const element = useRef<HTMLSpanElement>(null);
  const displayed = useRef(value);

  useLayoutEffect(() => {
    const target = element.current;
    if (!target) return;

    const start = displayed.current;
    const show = (amount: number) => {
      displayed.current = amount;
      target.textContent = formatUSD(amount, decimals) + suffix;
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      Math.abs(value - start) < 0.01
    ) {
      show(value);
      return;
    }

    show(start);
    const startTime = performance.now();
    let frame: number;
    function tick(now: number) {
      const progress = Math.min((now - startTime) / 260, 1);
      show(start + (value - start) * (1 - (1 - progress) ** 3));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [decimals, suffix, value]);

  return (
    <span ref={element} id={id} className={className}>
      {formatUSD(value, decimals) + suffix}
    </span>
  );
}

export function MetaCalculator() {
  const [market, setMarket] = useState<(typeof markets)[number]>(markets[0]);
  const [chats, setChats] = useState(1_500);
  const [messages, setMessages] = useState(5);
  const aiResponses = Math.round(chats * 1.5);
  const suggestedPlan = plans.find((plan) => aiResponses <= plan.maxResponses);
  const total = chats * messages;
  const billed = Math.max(0, total - monthlyFreeMessages);
  const consolidated = Math.round(chats * Math.min(messages, 1.5));
  const billedConsolidated = Math.max(0, consolidated - monthlyFreeMessages);
  const cost = billed * market.rate;
  const consolidatedCost = billedConsolidated * market.rate;
  const savings = Math.max(0, cost - consolidatedCost);
  const freePercent = Math.min(
    100,
    Math.round((monthlyFreeMessages / total) * 100),
  );
  const freeNote =
    billed > 0
      ? "Cupo gratis de Meta (1.000 msg/mes) cubierto: " +
        freePercent +
        "% · Se facturan " +
        integer.format(billed) +
        " mensajes excedentes."
      : "Tu volumen actual entra dentro del cupo gratuito de 1.000 mensajes de servicio/mes de Meta.";

  return (
    <section
      id="calculadora"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 reveal"
    >
      <div className="max-w-3xl mb-12">
        <span className="font-mono text-xs text-brand uppercase tracking-wider">
          EL CAMBIO QUE CASI NADIE TE EXPLICÓ
        </span>
        <h2 className="mt-3 text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-textPrimary leading-tight">
          Desde octubre de 2026, cada burbuja de más en WhatsApp API te cuesta
          dólares.
        </h2>
        <p className="mt-4 text-textSecondary text-base leading-relaxed">
          Meta eliminó las respuestas de servicio ilimitadas por API: después de
          los primeros 1.000 mensajes mensuales por número,{" "}
          <span className="text-textPrimary">
            cada mensaje que envía tu equipo o tu bot se factura en dólares
          </span>
          . Mirá la diferencia real en tu país:
        </p>
      </div>

      <div className="sb-card rounded-xl p-5 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-7">
            <div>
              <p
                id="country-label"
                className="block font-mono text-xs text-textSecondary uppercase tracking-wider mb-3"
              >
                1. Elegí tu país (tarifa Servicio &gt;1.000 msg)
              </p>
              <div
                id="country-pills"
                role="group"
                aria-labelledby="country-label"
                className="grid grid-cols-2 sm:grid-cols-3 gap-2"
              >
                {markets.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    data-code={item.code}
                    aria-pressed={item === market}
                    onClick={() => setMarket(item)}
                    className={
                      "country-pill px-3 py-2 rounded-lg border text-left transition-colors " +
                      (item === market
                        ? "border-brand/50 bg-brand/10"
                        : "border-white/[0.08] bg-bgBase hover:border-white/[0.18]")
                    }
                  >
                    <span className="block text-xs font-medium text-textPrimary">
                      {item.name}
                    </span>
                    <span className="block font-mono text-[10px] text-textMuted">
                      {"$" + item.rate.toFixed(4).replace(".", ",")}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="slider-chats"
                  className="text-sm font-medium text-textPrimary"
                >
                  Conversaciones atendidas por mes
                </label>
                <span
                  id="val-chats"
                  className="font-mono text-sm text-brand font-semibold"
                >
                  {integer.format(chats)}
                </span>
              </div>
              <input
                id="slider-chats"
                type="range"
                min="200"
                max="10000"
                step="100"
                value={chats}
                onChange={(event) =>
                  setChats(event.currentTarget.valueAsNumber)
                }
                className="sb-slider"
              />
              <div className="flex justify-between font-mono text-[10px] text-textMuted mt-1.5">
                <span>200 chats</span>
                <span>5.000 chats</span>
                <span>10.000 chats</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="slider-msgs"
                  className="text-sm font-medium text-textPrimary"
                >
                  Mensajes que hoy mandás por chat
                </label>
                <span
                  id="val-msgs"
                  className="font-mono text-sm text-brand font-semibold"
                >
                  {messages + " burbujas"}
                </span>
              </div>
              <input
                id="slider-msgs"
                type="range"
                min="2"
                max="8"
                step="1"
                value={messages}
                onChange={(event) =>
                  setMessages(event.currentTarget.valueAsNumber)
                }
                className="sb-slider"
              />
              <div className="flex justify-between font-mono text-[10px] text-textMuted mt-1.5">
                <span>2 (prolijo)</span>
                <span>5 (bot común)</span>
                <span>8 (muy fragmentado)</span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-bgBase border border-white/[0.06]">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-textSecondary">
                  Volumen total mensual estimado
                </span>
                <span
                  id="calc-total-msgs"
                  className="font-mono text-textPrimary font-medium"
                >
                  {integer.format(total) + " mensajes"}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  id="calc-free-bar"
                  className="h-full bg-brand rounded-full transition-all duration-300"
                  style={{ width: freePercent + "%" }}
                ></div>
              </div>
              <p
                id="calc-free-note"
                className="mt-2 font-mono text-[11px] text-textMuted"
              >
                {freeNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="p-4 sm:p-5 rounded-xl bg-bgBase border border-danger/30">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-sm font-medium text-textPrimary">
                  Bot común / Equipo fragmentado
                </span>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-danger/10 text-danger border border-danger/25">
                  Sin consolidar
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-2">
                <div>
                  <CostTicker
                    className="font-mono text-2xl sm:text-3xl font-semibold text-danger"
                    id="res-bad-cost"
                    value={cost}
                  />
                  <span className="font-mono text-xs text-textMuted">
                    {" "}
                    /mes en Meta
                  </span>
                </div>
                <span
                  id="res-bad-billed"
                  className="font-mono text-xs text-textMuted"
                >
                  {integer.format(billed) + " msg cobrados"}
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-bgBase border border-amberWarn/30">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-sm font-medium text-textPrimary">
                  Meta Business Agent (por tokens)
                </span>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-amberWarn/10 text-amberWarn border border-amberWarn/25">
                  ~$0,045/msg
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-2">
                <div>
                  <CostTicker
                    className="font-mono text-2xl sm:text-3xl font-semibold text-amberWarn"
                    id="res-meta-agent"
                    value={total * metaAgentRate}
                  />
                  <span className="font-mono text-xs text-textMuted">
                    {" "}
                    /mes est.
                  </span>
                </div>
              </div>
              <p className="mt-2 font-mono text-[11px] text-textMuted">
                Sin 1.000 gratis · Se cobra incluso en anuncios · Prohibido en
                Salud y Finanzas
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#101815] border border-brand/45 shadow-[0_0_30px_rgba(62,207,142,0.08)]">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-sm font-semibold text-textPrimary">
                  Con Escalando Labs
                </span>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-brand/15 text-brand border border-brand/30">
                  Respuestas consolidadas
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-2">
                <div>
                  <CostTicker
                    className="font-mono text-2xl sm:text-3xl font-semibold text-brand"
                    id="res-escalando-cost"
                    value={consolidatedCost}
                  />
                  <span className="font-mono text-xs text-textMuted">
                    {" "}
                    /mes en Meta
                  </span>
                </div>
                <span
                  id="res-escalando-billed"
                  className="font-mono text-xs text-textSecondary"
                >
                  {integer.format(billedConsolidated) + " msg cobrados"}
                </span>
              </div>

              <div className="mt-4 pt-3.5 border-t border-brand/20 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="block font-mono text-[10px] uppercase text-textMuted">
                    Ahorro estimado frente a bot común
                  </span>
                  <CostTicker
                    id="res-saving-month"
                    className="font-mono text-base font-semibold text-brand"
                    value={savings}
                    suffix=" /mes"
                  />
                </div>
                <div className="text-right">
                  <span className="block font-mono text-[10px] uppercase text-textMuted">
                    Proyección anual
                  </span>
                  <CostTicker
                    id="res-saving-year"
                    className="font-mono text-sm font-semibold text-textPrimary"
                    value={savings * 12}
                    decimals={0}
                    suffix=" /año"
                  />
                </div>
              </div>
              {suggestedPlan && (
                <p className="mt-3 font-mono text-[11px] text-textSecondary" aria-live="polite">
                  {`Plan sugerido: ${suggestedPlan.name} (USD ${suggestedPlan.price}/mes · hasta ${integer.format(suggestedPlan.maxResponses)} resp. IA)`}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-textMuted leading-relaxed max-w-2xl">
            Cálculo basado en tarifas oficiales publicadas por Meta desde el
            1/10/2026 (cupo de 1.000 mensajes de servicio gratis/mes por
            número). Escalando Labs no cobra recargo sobre tus mensajes: le
            pagás a Meta costo directo oficial.
          </p>
          <a
            href={whatsappLink(
              "Hola, probé la calculadora de Meta 2026 y quiero evaluar mi volumen real.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brandHover transition-colors"
          >
            ¿Querés que revisemos tu volumen real? Consultanos por WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}
