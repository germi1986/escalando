"use client";

import { useEffect, useState } from "react";

type Message = { from: "cliente" | "asistente"; text: string };

type Scenario = {
  tab: string;
  messages: Message[];
  ticket: {
    title: string;
    status: string;
    tone: "ok" | "info" | "aviso";
    lines?: [string, string][];
    total?: string;
    note: string;
  };
};

const scenarios: Scenario[] = [
  {
    tab: "Ropa",
    messages: [
      { from: "cliente", text: "Hola! Quiero 2 remeras negras talle M, con envío a Lanús" },
      { from: "asistente", text: "2 remeras negras M: $36.000. Envío a Lanús: $2.500. Total: $38.500. ¿Confirmás el pedido?" },
      { from: "cliente", text: "Sí, confirmo" },
      { from: "asistente", text: "¡Listo! Pedido confirmado." },
    ],
    ticket: {
      title: "Pedido de Sofía",
      status: "Confirmado",
      tone: "ok",
      lines: [
        ["2 Remera negra M", "$36.000"],
        ["Envío a Lanús", "$2.500"],
      ],
      total: "$38.500",
      note: "Te queda armado. Lo revisás y lo preparás.",
    },
  },
  {
    tab: "Ferretería",
    messages: [
      { from: "cliente", text: "Cuánto sale el látex blanco de 10 litros?" },
      { from: "asistente", text: "El látex blanco de 10 litros sale $42.000." },
      { from: "cliente", text: "Y hasta qué hora abren?" },
      { from: "asistente", text: "Hoy estamos hasta las 18." },
    ],
    ticket: {
      title: "Consulta de Martín",
      status: "Respondida",
      tone: "info",
      lines: [
        ["Látex blanco 10 L", "$42.000"],
        ["Cierre", "18:00"],
      ],
      note: "Los dos datos salieron de lo que cargaste.",
    },
  },
  {
    tab: "Comida",
    messages: [
      { from: "cliente", text: "Tienen algo para celíacos?" },
      { from: "asistente", text: "No tengo ese dato. Te paso con una persona del equipo." },
    ],
    ticket: {
      title: "Charla con Lucía",
      status: "Te espera",
      tone: "aviso",
      note: "No estaba entre tus datos, así que no inventó una respuesta. Seguís vos.",
    },
  },
];

const stepMs = 750;

export default function ChatDemo() {
  const [active, setActive] = useState(0);
  // Arranca completa: sin JavaScript o con movimiento reducido se lee igual.
  const [visible, setVisible] = useState(Number.POSITIVE_INFINITY);

  const scenario = scenarios[active];
  const finished = visible >= scenario.messages.length + 1;

  useEffect(() => {
    if (finished) return undefined;
    const timer = window.setTimeout(() => setVisible((count) => count + 1), stepMs);
    return () => window.clearTimeout(timer);
  }, [finished, visible]);

  const play = (index: number) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setActive(index);
    setVisible(reduceMotion ? Number.POSITIVE_INFINITY : 1);
  };

  const { ticket } = scenario;

  return (
    <div className="demo" id="demo">
      <div className="demo-tabs" role="group" aria-labelledby="demo-label">
        <span id="demo-label">Probá con un rubro</span>
        {scenarios.map((item, index) => (
          <button key={item.tab} type="button" aria-pressed={index === active} onClick={() => play(index)}>
            {item.tab}
          </button>
        ))}
      </div>

      <div className="demo-stage">
        <ol className="chat" aria-label="Charla de ejemplo por WhatsApp">
          {scenario.messages.map((message, index) => (
            <li key={`${active}-${index}`} className={`bubble ${message.from}`} data-hidden={index >= visible || undefined}>
              <span className="sr-only">{message.from === "cliente" ? "Cliente: " : "Asistente: "}</span>
              {message.text}
            </li>
          ))}
        </ol>

        <div className="ticket" key={active} data-hidden={!finished || undefined} aria-live="polite">
          <p className="ticket-title">{ticket.title}</p>
          <p className={`ticket-status ${ticket.tone}`}>{ticket.status}</p>
          {ticket.lines ? (
            <dl>
              {ticket.lines.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
              {ticket.total ? (
                <div className="ticket-total">
                  <dt>Total</dt>
                  <dd>{ticket.total}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}
          <p className="ticket-note">{ticket.note}</p>
        </div>
      </div>
      <p className="demo-caption">Ejemplos con negocios y precios inventados.</p>
    </div>
  );
}
