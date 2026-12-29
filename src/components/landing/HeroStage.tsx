"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

const commonMessages = [
  "¡Hola! 👋",
  "Sí, tenemos stock disponible",
  "El combo x12 sale $18.500",
  "El envío a Palermo depende de la demora",
  "¿Querés que te pase el alias?",
];
const consolidatedMessages = [
  "¡Hola Martín! El combo x12 sale $18.500 (precio vigente hoy). El envío a Palermo tiene una demora estimada de 35 min. ¿Te lo confirmo y te paso los datos para abonar?",
];
const telemetry = {
  escalando: {
    badge: "OPTIMIZADO",
    count: "1 mensaje",
    saving: "-80% costo Meta",
    cost: "USD 0,026",
    control:
      "Precio validado por código ($18.500), zona verificada y derivación humana lista en 1 clic sin perder contexto.",
    projection: "Ahorrás ~USD 156/mes",
  },
  common: {
    badge: "FUGA DE COSTOS",
    count: "5 mensajes",
    saving: "5× más caro",
    cost: "USD 0,130",
    control:
      "Fragmentación en 5 burbujas sueltas. Sin validación determinista de precios ni pausa limpia para tu equipo.",
    projection: "Gastás USD 169/mes",
  },
};
type Mode = keyof typeof telemetry;
const tabClass = "px-3 py-1.5 rounded-md text-xs font-medium transition-colors";
const tabInactive = "text-textSecondary hover:text-textPrimary";

export function HeroStage() {
  const [mode, setMode] = useState<Mode>("escalando");
  const [run, setRun] = useState(0);
  const [human, setHuman] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const escalando = mode === "escalando";
  const messages = escalando ? consolidatedMessages : commonMessages;
  const metrics = telemetry[mode];
  const accent = escalando ? "text-brand" : "text-danger";
  const pill = escalando
    ? "bg-brand/10 text-brand border-brand/25"
    : "bg-danger/10 text-danger border-danger/25";
  const status = human
    ? "Atendido por tu equipo — IA pausada"
    : escalando
      ? "IA Acotada Activa"
      : "Bot Genérico";

  function play(nextMode: Mode) {
    setMode(nextMode);
    setRun((current) => current + 1);
    setVisibleCount(0);
    setHuman(false);
  }

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timers = messages.map((_, index) =>
      window.setTimeout(
        () => setVisibleCount(index + 1),
        reduced ? 0 : escalando ? 220 : 180 + index * 340,
      ),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [escalando, messages, run]);

  return (
    <div
      id="hero-stage"
      className="mt-12 sm:mt-14 sb-card rounded-xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
    >
      <div className="px-4 py-3 bg-surfaceElevated border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/15"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-white/15"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-white/15"></span>
          </div>
          <span className="font-mono text-xs text-textMuted">
            escalando-panel / inbox-live
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex p-1 rounded-lg bg-bgBase border border-white/[0.08]"
            role="tablist"
            aria-label="Modo de simulación"
          >
            <button
              id="tab-bad-bot"
              onClick={() => play("common")}
              type="button"
              role="tab"
              aria-selected={!escalando}
              className={
                tabClass +
                " " +
                (!escalando
                  ? "bg-danger/15 text-danger border border-danger/30"
                  : tabInactive)
              }
            >
              Bot común / Desordenado
            </button>
            <button
              id="tab-escalando"
              onClick={() => play("escalando")}
              type="button"
              role="tab"
              aria-selected={escalando}
              className={
                tabClass +
                " " +
                (escalando
                  ? "bg-brand/15 text-brand border border-brand/30"
                  : tabInactive)
              }
            >
              Escalando Labs
            </button>
          </div>
          <button
            id="btn-replay-sim"
            onClick={() => play(mode)}
            type="button"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface hover:bg-white/[0.05] border border-white/[0.08] font-mono text-[11px] text-textSecondary hover:text-textPrimary transition-colors"
            title="Reproducir simulación"
          >
            <Icon name="rotate-ccw" className="w-3.5 h-3.5" />
            Reproducir
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#0E1011] flex flex-col justify-between min-h-[340px]">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-white/[0.06]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-surfaceElevated border border-white/[0.10] flex items-center justify-center font-mono text-xs text-textSecondary">
                  MG
                </div>
                <div>
                  <p className="text-sm font-medium text-textPrimary leading-tight">
                    Martín Gómez
                  </p>
                  <p className="font-mono text-[11px] text-textMuted">
                    +54 9 11 4821-XXXX · Ventana 24h activa
                  </p>
                </div>
              </div>
              <span
                id="stage-status-pill"
                className={
                  "font-mono text-[11px] px-2.5 py-1 rounded-full border " +
                  (human
                    ? "bg-amberWarn/15 text-amberWarn border-amberWarn/35"
                    : pill)
                }
              >
                {status}
              </span>
            </div>

            <div className="flex justify-start mb-4">
              <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-surfaceElevated border border-white/[0.08] px-3.5 py-2.5">
                <p className="text-sm text-textPrimary">
                  Hola! Precio del combo x12 y cuánto tarda el envío a Palermo?
                </p>
                <span className="block mt-1 font-mono text-[10px] text-textMuted">
                  20:14
                </span>
              </div>
            </div>

            <div
              id="stage-pipeline"
              className={
                escalando
                  ? "mb-4 flex flex-wrap items-center gap-1.5 font-mono text-[11px]"
                  : "hidden"
              }
            >
              <span className="px-2 py-0.5 rounded bg-brand/10 border border-brand/25 text-brand">
                Compuerta $0 ✓
              </span>
              <span className="text-textMuted">→</span>
              <span className="px-2 py-0.5 rounded bg-brand/10 border border-brand/25 text-brand">
                Regla Precios ✓
              </span>
              <span className="text-textMuted">→</span>
              <span className="px-2 py-0.5 rounded bg-brand/10 border border-brand/25 text-brand">
                IA Consolidada ✓
              </span>
            </div>

            <div
              id="stage-chat-responses"
              aria-live="polite"
              className="space-y-2 flex flex-col items-end"
            >
              {messages.slice(0, visibleCount).map((message) => (
                <div
                  key={message}
                  className={
                    escalando
                      ? "chat-bubble-enter max-w-[90%] rounded-xl rounded-tr-sm bg-brand/15 border border-brand/35 px-3.5 py-2.5 text-sm text-textPrimary leading-relaxed"
                      : "chat-bubble-enter max-w-[85%] rounded-xl rounded-tr-sm bg-danger/10 border border-danger/30 px-3 py-2 text-xs sm:text-sm text-textPrimary"
                  }
                >
                  {message}
                </div>
              ))}
            </div>
          </div>

          <div
            id="stage-human-bar"
            className={
              escalando
                ? "mt-5 pt-3.5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3"
                : "hidden"
            }
          >
            <span
              id="stage-human-hint"
              className="font-mono text-[11px] text-textMuted"
            >
              {human
                ? "Control humano activo. La IA no intervendrá en este chat."
                : "¿Cierre o consulta especial? Tomá el control en 1 clic."}
            </span>
            <button
              id="btn-take-human"
              aria-pressed={human}
              onClick={() => setHuman((current) => !current)}
              type="button"
              className={
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-medium text-xs transition-colors " +
                (human
                  ? "bg-white/[0.06] hover:bg-white/[0.12] border-white/[0.14] text-textPrimary"
                  : "bg-brand/15 hover:bg-brand/25 border-brand/35 text-brand")
              }
            >
              <Icon
                name={human ? "play" : "user-check"}
                className="w-3.5 h-3.5"
              />
              {human ? "Reactivar IA" : "Tomar control humano"}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 p-4 sm:p-6 bg-surface flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-textMuted">
                Telemetría Meta Oct 2026
              </span>
              <span
                id="telemetry-badge"
                className={
                  "font-mono text-[11px] px-2 py-0.5 rounded border " + pill
                }
              >
                {metrics.badge}
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-lg bg-bgBase border border-white/[0.06]">
                <p className="font-mono text-[11px] text-textMuted mb-1">
                  Mensajes de servicio cobrados
                </p>
                <div className="flex items-baseline justify-between">
                  <span
                    id="telemetry-count"
                    className={"font-mono text-2xl font-semibold " + accent}
                  >
                    {metrics.count}
                  </span>
                  <span
                    id="telemetry-saving"
                    className={"font-mono text-xs " + accent}
                  >
                    {metrics.saving}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-bgBase border border-white/[0.06]">
                <p className="font-mono text-[11px] text-textMuted mb-1">
                  Costo por esta consulta (Argentina)
                </p>
                <div className="flex items-baseline justify-between">
                  <span
                    id="telemetry-cost"
                    className="font-mono text-xl font-semibold text-textPrimary"
                  >
                    {metrics.cost}
                  </span>
                  <span className="font-mono text-[11px] text-textMuted">
                    Tarifa oficial API
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-bgBase border border-white/[0.06]">
                <p className="font-mono text-[11px] text-textMuted mb-1.5">
                  Control operativo
                </p>
                <p
                  id="telemetry-control"
                  className="text-xs text-textSecondary leading-relaxed"
                >
                  {metrics.control}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between font-mono text-[11px] text-textMuted">
            <span>Proyección 1.500 chats/mes:</span>
            <span id="telemetry-projection" className={"font-medium " + accent}>
              {metrics.projection}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
