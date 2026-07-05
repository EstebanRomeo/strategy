import React from "react";
import useReveal from "../hooks/useReveal";
import useGlowCard from "../hooks/useGlowCard";

const SERVICES = [
  {
    tag: "Automatización",
    title: "Automatización de procesos",
    items: ["WhatsApp", "Emails", "CRM", "Facturación", "Turnos", "Ventas"]
  },
  {
    tag: "IA aplicada",
    title: "Inteligencia artificial",
    items: [
      "Asistentes virtuales",
      "Clasificación de información",
      "Análisis de datos",
      "IA para atención al cliente"
    ]
  },
  {
    tag: "Software",
    title: "Desarrollo de software",
    items: ["Sistemas internos", "Plataformas web", "Paneles administrativos"]
  },
  {
    tag: "Conexión",
    title: "Integración de herramientas",
    items: ["Google Workspace", "APIs", "ERPs y CRMs", "Bases de datos"]
  },
  {
    tag: "Acompañamiento",
    title: "Consultoría tecnológica",
    items: [
      "Diagnóstico de procesos",
      "Qué implementar y cómo",
      "Roadmap tecnológico"
    ]
  },
  {
    tag: "Resultado",
    title: "El objetivo final",
    items: [
      "Menos tareas manuales",
      "Más tiempo para crecer",
      "Decisiones con datos reales"
    ]
  }
];

function ServiceCard({ tag, title, items }) {
  const glow = useGlowCard();

  return (
    <div
      className="svc-card"
      ref={glow.ref}
      onMouseMove={glow.onMouseMove}
      onMouseLeave={glow.onMouseLeave}
    >
      <div className="svc-tag">{tag}</div>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Services() {
  const sh = useReveal();
  const grid = useReveal();

  return (
    <section id="servicios" className="sec">
      <div className="sh reveal" ref={sh}>
        <div className="tag">Qué ofrecemos</div>
        <h2>Soluciones agrupadas, no una lista interminable.</h2>
        <p>Cada bloque resuelve un tipo de fricción distinto dentro de tu empresa.</p>
      </div>
      <div className="services-grid stagger-children reveal" ref={grid}>
        {SERVICES.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}
