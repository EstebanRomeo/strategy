import React from "react";
import useReveal from "../hooks/useReveal";

const PROBLEMS = [
  "Pierde horas haciendo tareas manuales que podrían resolverse solas.",
  "Tiene información desordenada en planillas, chats y carpetas.",
  "Usa diez aplicaciones distintas que no se comunican entre sí.",
  "Responde mensajes de clientes todo el día sin sistema.",
  "No sabe qué pasa en el negocio cuando no está presente.",
  "Tiene empleados haciendo trabajo repetitivo que no aporta valor."
];

export default function Problems() {
  const sh = useReveal();
  const grid = useReveal();

  return (
    <section id="problemas" className="sec">
      <div className="sh reveal" ref={sh}>
        <div className="tag">El problema</div>
        <h2>Tu negocio funciona, pero te está costando demasiado.</h2>
        <p>Los frenos más comunes antes de trabajar con nosotros.</p>
      </div>
      <div className="prob-grid stagger-children reveal" ref={grid}>
        {PROBLEMS.map((text, i) => (
          <div className="prob-item" key={text}>
            <span className="prob-num">{String(i + 1).padStart(2, "0")}</span>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
