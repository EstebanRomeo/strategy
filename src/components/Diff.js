import React from "react";
import useReveal from "../hooks/useReveal";

const VALUES = [
  "Pensamos antes de programar",
  "Automatizamos antes de complicar",
  "Soluciones simples",
  "Medimos resultados",
  "Evolucionamos con el cliente",
  "La tecnología ahorra tiempo, no lo agrega",
  "Cada proyecto genera impacto real"
];

export default function Diff() {
  const center = useReveal();
  const vals = useReveal();

  return (
    <section className="sec">
      <div className="diff-c reveal" ref={center}>
        <div className="tag" style={{ justifyContent: "center" }}>
          Qué nos diferencia
        </div>
        <div className="negs" style={{ marginTop: "20px" }}>
          No somos solo desarrolladores. No somos solo una agencia. No somos
          solo consultores.
        </div>
        <div className="pos">Somos socios tecnológicos.</div>
      </div>
      <div className="vals stagger-children reveal" ref={vals}>
        {VALUES.map((value) => (
          <div className="val" key={value}>
            {value}
          </div>
        ))}
      </div>
    </section>
  );
}
