import Image from "next/image";
import Link from "next/link";
import "./landing.css";
import ChatDemo from "./components/ChatDemo";
import PrivacyPreferencesButton from "./components/PrivacyPreferencesButton";
import { plans } from "./plans";
import { whatsappUrl } from "@/lib/contact";

const joinUrl = whatsappUrl("Hola, quiero sumar mi negocio a Escalando Labs.");

const comparison = [
  {
    question: "¿El cliente escribe como siempre?",
    catalog: "No, completa un formulario",
    bot: "Sí",
    escalando: "Sí",
  },
  {
    question: "¿De dónde sale la respuesta?",
    catalog: "De tu catálogo",
    bot: "La redacta la IA y puede errar un precio",
    escalando: "De los productos y precios que cargaste",
  },
  {
    question: "¿Y si no sabe?",
    catalog: "No responde preguntas",
    bot: "Puede improvisar",
    escalando: "Le pasa la charla a una persona",
  },
];

const steps = [
  { title: "Cargás tu catálogo", text: "Productos, precios, horarios y zonas de envío." },
  { title: "Lo probamos juntos", text: "Ves cómo responde antes de que le escriba un cliente." },
  { title: "Conectamos tu WhatsApp", text: "Con la plataforma oficial de Meta." },
];

const questions = [
  {
    question: "¿Ya lo puedo usar?",
    answer:
      "Estamos en etapa de lanzamiento. Hoy podés cargar tu negocio, tu catálogo, tus clientes y tu equipo. WhatsApp y las respuestas automáticas todavía no están habilitados: los vamos a activar negocio por negocio y te avisamos cuando sea tu turno.",
  },
  {
    question: "¿Pago algo más?",
    answer:
      "El alta no tiene costo. Meta te cobra directamente los mensajes de tu número según su tarifa, y eso no está incluido en el plan.",
  },
  {
    question: "¿Puede equivocarse?",
    answer:
      "Puede elegir mal una respuesta, pero no inventa productos ni precios. Cada pedido lo ves en el panel antes de prepararlo, y podés tomar la charla en cualquier momento.",
  },
  {
    question: "¿Sirve para mi rubro?",
    answer: "Si vendés productos por WhatsApp, sí: ropa, comida, ferretería, librería o lo que tengas en tu catálogo. Si trabajás con turnos o presupuestos a medida, escribinos y te decimos si hoy encaja.",
  },
];

export default function HomePage() {
  return (
    <div className="landing">
      <a className="skip" href="#contenido">
        Ir al contenido
      </a>

      <header className="top wrap">
        <Link className="brand" href="/" aria-label="Escalando Labs, inicio">
          <Image src="/brand-icon.png" alt="" width={36} height={36} priority />
          Escalando Labs
        </Link>
        <nav aria-label="Secciones">
          <a href="#diferencia">Diferencia</a>
          <a href="#planes">Planes</a>
          <a href="#preguntas">Preguntas</a>
        </nav>
        <a className="button small" href={joinUrl} target="_blank" rel="noopener noreferrer" data-analytics-location="header">
          Escribinos
        </a>
      </header>

      <main id="contenido">
        <section className="hero wrap">
          <div className="hero-copy">
            <h1>Tu WhatsApp toma pedidos. Vos seguí con lo tuyo.</h1>
            <p>Un asistente que contesta con tus productos y tus precios. Si no sabe algo, te pasa la charla.</p>
            <a className="button" href={joinUrl} target="_blank" rel="noopener noreferrer" data-analytics-location="hero">
              Quiero ser de los primeros
            </a>
            <p className="hero-note">En lanzamiento: activamos WhatsApp negocio por negocio.</p>
          </div>
          <ChatDemo />
        </section>

        <section className="difference wrap" id="diferencia">
          <h2>No inventa. Esa es la diferencia.</h2>
          <table>
            <thead>
              <tr>
                <td />
                <th scope="col">Catálogo digital</th>
                <th scope="col">Bot con IA común</th>
                <th scope="col">Escalando Labs</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.question}>
                  <th scope="row">{row.question}</th>
                  <td data-label="Catálogo digital">{row.catalog}</td>
                  <td data-label="Bot con IA común">{row.bot}</td>
                  <td data-label="Escalando Labs">{row.escalando}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="start wrap">
          <h2>Cómo empezás</h2>
          <ol>
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="pricing" id="planes" data-analytics-view="planes">
          <div className="wrap">
            <h2>Planes por mes, alta sin costo</h2>
            <div className="plans">
              {plans.map((plan) => (
                <article key={plan.name} className="plan">
                  <h3>{plan.name}</h3>
                  <p className="price">
                    USD {plan.price} <span>por mes</span>
                  </p>
                  <p className="audience">{plan.audience}</p>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <a
                    className="button"
                    href={whatsappUrl(`Hola, me interesa el plan ${plan.name} de Escalando Labs.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics-location={`plan_${plan.name.toLowerCase()}`}
                  >
                    Quiero ser de los primeros
                  </a>
                </article>
              ))}
            </div>
            <p className="pricing-note">Los mensajes son por mes. Lo que cobra Meta por usar WhatsApp se paga aparte, directamente a Meta.</p>
          </div>
        </section>

        <section className="questions wrap" id="preguntas">
          <h2>Preguntas</h2>
          <div>
            {questions.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="closing wrap">
          <h2>Contanos qué vendés y te mostramos cómo quedaría.</h2>
          <a className="button" href={joinUrl} target="_blank" rel="noopener noreferrer" data-analytics-location="final_cta">
            Escribinos por WhatsApp
          </a>
        </section>
      </main>

      <footer className="wrap">
        <p>
          Escalando Labs es Tech Provider de Meta. Un servicio de Germán Argüello, hecho en Buenos Aires.{" "}
          <a href="mailto:contacto@escalandolabs.com">contacto@escalandolabs.com</a>
        </p>
        <nav aria-label="Páginas legales">
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/terminos">Términos</Link>
          <Link href="/contacto">Contacto</Link>
          <Link href="/eliminacion-datos">Eliminación de datos</Link>
          <PrivacyPreferencesButton />
        </nav>
      </footer>
    </div>
  );
}
