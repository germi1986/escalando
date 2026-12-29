"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { whatsappLink } from "@/src/lib/landing-config";

type DemoStage = {
  eyebrow: string;
  title: string;
  summary: string;
  clientMessage: string;
  aiReply: string;
  humanNote: string;
  interest: string;
  interestLevel: number;
  priority: string;
  priorityLevel: number;
  status: string;
  intent: string;
  segment: string;
  action: string;
  events: string[];
};

const whatsappUrl = whatsappLink(
  "Hola, vi la demo visual de Escalando Labs y quiero evaluar mi caso.",
);

const stages: DemoStage[] = [
  {
    eyebrow: "01 · Captura",
    title: "WhatsApp deja de ser una bandeja suelta.",
    summary:
      "El sistema recibe el mensaje, reconoce al contacto, recupera contexto histórico y evita que el equipo arranque desde cero.",
    clientMessage:
      "Hola, compré hace unos meses. ¿Sigue vigente la promo de esta semana?",
    aiReply:
      "Sí. Te puedo orientar con la promo vigente y, si querés, también revisar qué opción encaja mejor con tu compra anterior.",
    humanNote:
      "Cliente histórico detectado · 143 días sin comprar · ticket promedio alto",
    interest: "Consulta inicial",
    interestLevel: 1,
    priority: "Seguimiento estándar",
    priorityLevel: 1,
    status: "Conversación iniciada",
    intent: "Consulta comercial",
    segment: "Cliente recuperable",
    action: "Responder con contexto",
    events: [
      "contacto_identificado",
      "historial_cargado",
      "respuesta_contextual",
    ],
  },
  {
    eyebrow: "02 · Inteligencia",
    title: "Cada respuesta alimenta una lectura comercial.",
    summary:
      "La IA no solo contesta. Clasifica intención, sensibilidad al precio, urgencia y señales para decidir el próximo paso.",
    clientMessage:
      "Me interesa, pero quiero algo parecido a lo que compré antes. No quiero perder tiempo.",
    aiReply:
      "Perfecto. Tomo como referencia tu compra anterior y te muestro una opción directa. Si necesitás ajustar algo, lo derivo a una persona.",
    humanNote:
      "Intención alta · baja tolerancia a fricción · preferencia detectada",
    interest: "Interés activo",
    interestLevel: 2,
    priority: "Priorizar respuesta",
    priorityLevel: 2,
    status: "Lead calificado",
    intent: "Evaluación activa",
    segment: "Alta afinidad",
    action: "Priorizar seguimiento",
    events: ["intencion_clasificada", "score_actualizado", "segmento_asignado"],
  },
  {
    eyebrow: "03 · Control humano",
    title: "La automatización no reemplaza criterio.",
    summary:
      "Cuando aparece una conversación sensible, una objeción o una oportunidad fuerte, el sistema prepara el pase a una persona.",
    clientMessage:
      "Si me asegurás que llega antes del viernes, lo confirmo hoy.",
    aiReply:
      "Para no prometer algo incorrecto, te paso con una persona del equipo que puede confirmar stock, plazo y condiciones.",
    humanNote:
      "Derivación sugerida · oportunidad de cierre · requiere confirmación operativa",
    interest: "Intención de cierre",
    interestLevel: 3,
    priority: "Atención humana",
    priorityLevel: 3,
    status: "Listo para humano",
    intent: "Cierre posible",
    segment: "Oportunidad prioritaria",
    action: "Derivar a vendedor",
    events: ["riesgo_detectado", "handoff_preparado", "equipo_notificado"],
  },
  {
    eyebrow: "04 · Recuperación",
    title: "El valor queda registrado para volver a accionar.",
    summary:
      "La conversación actualiza el CRM, agenda el próximo seguimiento y deja datos exportables para que la base no vuelva a dormirse.",
    clientMessage:
      "Dale, escribime mañana con la confirmación y vemos cómo avanzamos.",
    aiReply:
      "Listo. Dejo registrado el interés y programo el seguimiento para mañana con el detalle pendiente.",
    humanNote:
      "Follow-up programado · CRM actualizado · campaña futura habilitada",
    interest: "Seguimiento programado",
    interestLevel: 3,
    priority: "Seguimiento prioritario",
    priorityLevel: 3,
    status: "Seguimiento activo",
    intent: "Interés confirmado",
    segment: "Recuperación caliente",
    action: "Agendar follow-up",
    events: ["crm_actualizado", "followup_programado", "base_recuperable"],
  },
];

const productSignals = [
  { label: "IA con contexto", value: "Responde con datos reales del negocio" },
  { label: "CRM comercial", value: "Clientes, etiquetas, historial y estado" },
  { label: "Humano al mando", value: "Derivación cuando hace falta criterio" },
  { label: "Campañas sanas", value: "Segmentación, frecuencia y trazabilidad" },
];

const pipeline = [
  "Mensaje entrante",
  "Identidad del cliente",
  "Historial comercial",
  "Clasificación IA",
  "Acción recomendada",
  "CRM actualizado",
];

function SignalMeter({
  label,
  value,
  level,
}: {
  label: string;
  value: string;
  level: number;
}) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-4">
        <span className="text-sm font-semibold text-textSecondary">
          {label}
        </span>
        <span className="text-sm font-semibold text-textPrimary">{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/[0.08]">
        <div
          className="h-full rounded-full bg-brand transition-all duration-700"
          style={{ width: `${level * 33.33}%` }}
        />
      </div>
    </div>
  );
}

function SignalCard({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-xl border border-white/[0.08] bg-surface p-5">
      <p className="text-xs font-black uppercase tracking-[0.18em] text-brand">
        {label}
      </p>
      <p className="mt-3 text-sm leading-7 text-textSecondary">{value}</p>
    </article>
  );
}

export default function DemoExperience() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % stages.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  const visibleEvents = useMemo(() => stage.events, [stage]);

  return (
    <main data-analytics-view="demo_visual" className="relative z-10">
      <section className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center lg:px-8 lg:py-16">
        <div>
          <p className="inline-flex rounded-full border border-white/[0.08] bg-surfaceElevated px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-brand">
            Escenario ilustrativo · operación WhatsApp IA
          </p>
          <h1 className="mt-7 text-5xl font-semibold leading-[0.94] tracking-[-0.06em] text-textPrimary md:text-7xl">
            Mirá cómo WhatsApp se convierte en sistema comercial.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-textSecondary">
            Una conversación entra. Escalando Labs la entiende, la ordena, la
            mide y activa el próximo paso sin perder control humano.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-textMuted">
            Es una simulación de flujo: no representa resultados, porcentajes ni
            datos de clientes.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {productSignals.map((signal) => (
              <SignalCard key={signal.label} {...signal} />
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-surface">
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-surfaceElevated px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-brand" />
                <div>
                  <p className="text-sm font-bold text-textPrimary">
                    Centro de operación
                  </p>
                  <p className="text-xs text-textMuted">
                    WhatsApp · IA · CRM · Equipo humano
                  </p>
                </div>
              </div>
              <p className="rounded-full border border-white/[0.08] px-3 py-1 text-xs font-bold text-brand">
                Ejemplo
              </p>
            </div>

            <div className="grid min-h-[620px] gap-0 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
              <div className="border-b border-white/[0.08] p-5 lg:border-b-0 lg:border-r">
                <div className="rounded-xl border border-white/[0.08] bg-surfaceElevated p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-textMuted">
                    Cliente · WhatsApp
                  </p>
                  <p className="mt-4 text-base leading-7 text-textPrimary">
                    {stage.clientMessage}
                  </p>
                </div>

                <div className="ml-6 mt-4 rounded-xl border border-brand/25 bg-brand/[0.08] p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                    IA comercial
                  </p>
                  <p className="mt-4 text-base leading-7 text-textPrimary">
                    {stage.aiReply}
                  </p>
                </div>

                <div className="mt-5 rounded-xl border border-white/[0.08] bg-surface p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                    Nota para el equipo
                  </p>
                  <p className="mt-3 text-sm leading-7 text-textSecondary">
                    {stage.humanNote}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-4 gap-2">
                  {stages.map((item, index) => (
                    <button
                      key={item.eyebrow}
                      onClick={() => setActive(index)}
                      className={`h-2 rounded-full transition ${
                        index === active
                          ? "bg-brand"
                          : "bg-white/[0.08] hover:bg-brand/35"
                      }`}
                      aria-pressed={index === active}
                      aria-label={`Ver etapa ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="p-5">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-brand">
                  {stage.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.045em] text-textPrimary">
                  {stage.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-textSecondary">
                  {stage.summary}
                </p>

                <div className="mt-6 grid gap-4">
                  <SignalMeter
                    label="Señal de interés"
                    value={stage.interest}
                    level={stage.interestLevel}
                  />
                  <SignalMeter
                    label="Prioridad de seguimiento"
                    value={stage.priority}
                    level={stage.priorityLevel}
                  />
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <SignalCard label="Estado" value={stage.status} />
                  <SignalCard label="Intención" value={stage.intent} />
                  <SignalCard label="Segmento" value={stage.segment} />
                  <SignalCard label="Próxima acción" value={stage.action} />
                </div>

                <div className="mt-6 rounded-xl border border-white/[0.08] bg-surfaceElevated p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-bold text-textPrimary">
                      Eventos del sistema
                    </p>
                    <p className="text-xs text-textMuted">
                      Auditoría operativa
                    </p>
                  </div>
                  <div className="mt-4 space-y-3 font-mono text-sm">
                    {visibleEvents.map((event, index) => (
                      <div
                        key={event}
                        className="flex items-center gap-3 text-textSecondary"
                      >
                        <span className="text-brand">✓</span>
                        <span className="text-textMuted">
                          12:0{active + 3}:{24 + index}
                        </span>
                        <span className="min-w-0 wrap-anywhere">{event}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-white/[0.08] bg-surface/50">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-18">
          <div className="grid gap-4 md:grid-cols-6">
            {pipeline.map((item, index) => (
              <div
                key={item}
                className="rounded-xl border border-white/[0.08] bg-surface p-5"
              >
                <p className="text-2xl font-semibold text-brand">
                  0{index + 1}
                </p>
                <p className="mt-4 text-sm font-semibold leading-6 text-textPrimary">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-surface p-7 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-brand">
                La diferencia real
              </p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.05em] text-textPrimary md:text-6xl">
                No vendemos un bot. Diseñamos una operación comercial.
              </h2>
            </div>
            <div className="space-y-4 text-base leading-8 text-textSecondary">
              <p>
                La demo muestra lo importante: cada mensaje genera contexto,
                cada contexto genera una decisión y cada decisión queda
                registrada para vender mejor sin castigar la reputación del
                número.
              </p>
              <p>
                Si tu WhatsApp hoy depende de memoria humana, notas sueltas y
                seguimientos manuales, el problema no es responder más rápido.
                El problema es que no tenés sistema.
              </p>
              <div className="flex flex-col gap-3 pt-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-location="demo_final_cta"
                  className="inline-flex items-center justify-center rounded-2xl bg-brand hover:bg-brandHover px-7 py-4 text-base font-bold text-[#07150E] transition hover:-translate-y-0.5"
                >
                  Quiero evaluar mi caso
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-2xl border border-white/[0.08] bg-surfaceElevated px-7 py-4 text-base font-bold text-textPrimary transition hover:border-brand/35"
                >
                  Volver a la landing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
