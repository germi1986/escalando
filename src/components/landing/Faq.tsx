"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

export function Faq({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<number | null>(null);

  function toggle(index: number) {
    setOpen((current) => (current === index ? null : index));
  }

  return (
    <section
      id="faq"
      className="max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-24 border-t border-white/[0.06] reveal"
    >
      <div className="text-center mb-12">
        <span className="font-mono text-xs text-brand uppercase tracking-wider">
          PREGUNTAS FRECUENTES
        </span>
        <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-textPrimary">
          Respuestas directas, sin letra chica.
        </h2>
      </div>

      <div className="space-y-3" id="faq-list">
        <div
          className="faq-item sb-card rounded-xl overflow-hidden"
          data-open={open === 1}
        >
          <button
            type="button"
            className="faq-trigger w-full px-5 py-4 flex items-center justify-between text-left gap-4"
            aria-expanded={open === 1}
            aria-controls="faq-answer-1"
            onClick={() => toggle(1)}
          >
            <span className="text-sm sm:text-base font-medium text-textPrimary">
              ¿Tengo que pagarle aparte a Meta por los mensajes?
            </span>
            <Icon
              name="plus"
              className="faq-icon w-4 h-4 text-textSecondary transition-transform duration-200 shrink-0"
            />
          </button>
          <div
            className="faq-content"
            id="faq-answer-1"
            aria-hidden={open !== 1}
          >
            <div className="overflow-hidden">
              <p className="px-5 pb-5 text-sm text-textSecondary leading-relaxed">
                Sí, y eso te conviene. Al conectarte como cuenta oficial, Meta
                te factura directo en tu panel a tarifa oficial sin ningún
                recargo nuestro. Además, Meta incluye{" "}
                <strong className="text-textPrimary font-medium">
                  1.000 mensajes de servicio gratis por mes por cada número
                </strong>{" "}
                y una ventana gratuita de 7 días para clientes que entran desde
                anuncios <em>Click-to-WhatsApp</em>. Nuestro sistema está
                diseñado para consolidar respuestas y cuidar ese saldo.
              </p>
            </div>
          </div>
        </div>

        <div
          className="faq-item sb-card rounded-xl overflow-hidden"
          data-open={open === 2}
        >
          <button
            type="button"
            className="faq-trigger w-full px-5 py-4 flex items-center justify-between text-left gap-4"
            aria-expanded={open === 2}
            aria-controls="faq-answer-2"
            onClick={() => toggle(2)}
          >
            <span className="text-sm sm:text-base font-medium text-textPrimary">
              ¿Puedo usar mi número actual o necesito uno dedicado?
            </span>
            <Icon
              name="plus"
              className="faq-icon w-4 h-4 text-textSecondary transition-transform duration-200 shrink-0"
            />
          </button>
          <div
            className="faq-content"
            id="faq-answer-2"
            aria-hidden={open !== 2}
          >
            <div className="overflow-hidden">
              <p className="px-5 pb-5 text-sm text-textSecondary leading-relaxed">
                Hoy operamos con una{" "}
                <strong className="text-textPrimary font-medium">
                  línea comercial oficial dedicada
                </strong>{" "}
                conectada a la API de WhatsApp (separada de la app del celular),
                lo que te da estabilidad total y permite que todo tu equipo
                atienda desde el panel sin depender de un teléfono encendido. La
                modalidad <em>WhatsApp Coexistence</em> (usar app y API en
                simultáneo) ya está en nuestra hoja de ruta próxima.
              </p>
            </div>
          </div>
        </div>

        <div
          className="faq-item sb-card rounded-xl overflow-hidden"
          data-open={open === 3}
        >
          <button
            type="button"
            className="faq-trigger w-full px-5 py-4 flex items-center justify-between text-left gap-4"
            aria-expanded={open === 3}
            aria-controls="faq-answer-3"
            onClick={() => toggle(3)}
          >
            <span className="text-sm sm:text-base font-medium text-textPrimary">
              ¿Sirve para clínicas, consultorios, estudios o servicios
              financieros?
            </span>
            <Icon
              name="plus"
              className="faq-icon w-4 h-4 text-textSecondary transition-transform duration-200 shrink-0"
            />
          </button>
          <div
            className="faq-content"
            id="faq-answer-3"
            aria-hidden={open !== 3}
          >
            <div className="overflow-hidden">
              <p className="px-5 pb-5 text-sm text-textSecondary leading-relaxed">
                Sí. A diferencia de <em>Meta Business Agent</em>, que prohíbe
                rubros como salud o finanzas, Escalando Labs funciona sobre la
                API oficial con reglas comerciales acotadas y derivación
                inmediata a tu equipo, sin restricciones de rubro.
              </p>
            </div>
          </div>
        </div>

        <div
          className="faq-item sb-card rounded-xl overflow-hidden"
          data-open={open === 4}
        >
          <button
            type="button"
            className="faq-trigger w-full px-5 py-4 flex items-center justify-between text-left gap-4"
            aria-expanded={open === 4}
            aria-controls="faq-answer-4"
            onClick={() => toggle(4)}
          >
            <span className="text-sm sm:text-base font-medium text-textPrimary">
              ¿Qué pasa si un cliente pregunta algo raro o se enoja?
            </span>
            <Icon
              name="plus"
              className="faq-icon w-4 h-4 text-textSecondary transition-transform duration-200 shrink-0"
            />
          </button>
          <div
            className="faq-content"
            id="faq-answer-4"
            aria-hidden={open !== 4}
          >
            <div className="overflow-hidden">
              <p className="px-5 pb-5 text-sm text-textSecondary leading-relaxed">
                Antes de que la IA responda, nuestras compuertas detectan si la
                persona pide hablar con un humano, hace un reclamo o sale del
                alcance definido. En ese caso, la conversación se pausa para la
                IA y pasa directo a tu bandeja para que responda tu equipo.
              </p>
            </div>
          </div>
        </div>

        <div
          className="faq-item sb-card rounded-xl overflow-hidden"
          data-open={open === 5}
        >
          <button
            type="button"
            className="faq-trigger w-full px-5 py-4 flex items-center justify-between text-left gap-4"
            aria-expanded={open === 5}
            aria-controls="faq-answer-5"
            onClick={() => toggle(5)}
          >
            <span className="text-sm sm:text-base font-medium text-textPrimary">
              ¿Me pueden bloquear el número por mandar campañas?
            </span>
            <Icon
              name="plus"
              className="faq-icon w-4 h-4 text-textSecondary transition-transform duration-200 shrink-0"
            />
          </button>
          <div
            className="faq-content"
            id="faq-answer-5"
            aria-hidden={open !== 5}
          >
            <div className="overflow-hidden">
              <p className="px-5 pb-5 text-sm text-textSecondary leading-relaxed">
                Operar sobre la API oficial de Meta reduce drásticamente el
                riesgo frente a herramientas no oficiales (por QR). Además,
                nuestras campañas trabajan con plantillas aprobadas por Meta,
                tandas controladas, control de duplicados y baja automática
                cuando un contacto no desea recibir promociones.
              </p>
            </div>
          </div>
        </div>

        <div
          className="faq-item sb-card rounded-xl overflow-hidden"
          data-open={open === 6}
        >
          <button
            type="button"
            className="faq-trigger w-full px-5 py-4 flex items-center justify-between text-left gap-4"
            aria-expanded={open === 6}
            aria-controls="faq-answer-6"
            onClick={() => toggle(6)}
          >
            <span className="text-sm sm:text-base font-medium text-textPrimary">
              ¿Tienen conexión con Instagram?
            </span>
            <Icon
              name="plus"
              className="faq-icon w-4 h-4 text-textSecondary transition-transform duration-200 shrink-0"
            />
          </button>
          <div
            className="faq-content"
            id="faq-answer-6"
            aria-hidden={open !== 6}
          >
            <div className="overflow-hidden">
              <p className="px-5 pb-5 text-sm text-textSecondary leading-relaxed">
                Actualmente todo el foco está en ofrecer una operación sólida
                sobre WhatsApp oficial. La integración con{" "}
                <strong className="text-textPrimary font-medium">
                  Instagram DM
                </strong>{" "}
                dentro del mismo panel está planificada a corto/mediano plazo y
                se incluirá en tu cuenta apenas quede habilitada.
              </p>
            </div>
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}
