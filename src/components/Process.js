import React from "react";
import useReveal from "../hooks/useReveal";

const NODES = [
  { icon: "⚡", cls: "n-trigger", label: "Entendemos", sub: "Trigger" },
  { icon: "🔍", cls: "n-analyze", label: "Detectamos", sub: "Analyze" },
  { icon: "🔀", cls: "n-if", label: "Diseñamos", sub: "IF / Switch" },
  { icon: "⚙️", cls: "n-build", label: "Implementamos", sub: "Execute" },
  { icon: "🔁", cls: "n-loop", label: "Optimizamos", sub: "Schedule" }
];

const STEPS = [
  {
    n: "01 · Trigger",
    title: "Entendemos el negocio",
    text: "Analizamos cómo trabaja la empresa antes de proponer cualquier solución."
  },
  {
    n: "02 · Analyze",
    title: "Detectamos oportunidades",
    text: "Identificamos procesos repetitivos que pueden hacerse automáticamente."
  },
  {
    n: "03 · IF / Switch",
    title: "Diseñamos la solución",
    text: "Elegimos la tecnología justa. A veces solo conectar herramientas alcanza."
  },
  {
    n: "04 · Execute",
    title: "Implementamos",
    text: "Automatizaciones, IA, sistemas, dashboards, integraciones, bots."
  },
  {
    n: "05 · Schedule",
    title: "Optimizamos siempre",
    text: "Seguimos mejorando para que la empresa siga creciendo después."
  }
];

function Connector({ id, delay }) {
  return (
    <div className="fn-conn">
      <svg viewBox="0 0 100 20" preserveAspectRatio="none">
        <path
          id={id}
          d="M0 10 L100 10"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="5,4"
        />
        <circle r="4" fill="white" opacity="0.8">
          <animateMotion dur="1.8s" repeatCount="indefinite" begin={`${delay}s`}>
            <mpath href={`#${id}`} />
          </animateMotion>
        </circle>
      </svg>
    </div>
  );
}

export default function Process() {
  const sh = useReveal();
  const canvas = useReveal();
  const steps = useReveal();

  return (
    <section id="proceso" className="sec n8n-sec">
      <div className="sh reveal" ref={sh}>
        <div className="tag">Cómo trabajamos</div>
        <h2>Primero entendemos. Después construimos.</h2>
        <p>Así luce el workflow que diseñamos para cada empresa.</p>
      </div>

      <div className="n8n-canvas reveal" ref={canvas}>
        <div className="n8n-topbar">
          <span className="d r"></span>
          <span className="d y"></span>
          <span className="d g"></span>
          <span className="lbl">STRATEGY Workflow — Diagnóstico & Automatización</span>
        </div>
        <div className="flow-nodes">
          {NODES.map((node, i) => (
            <React.Fragment key={node.cls}>
              <div className="fn-wrap">
                <div className={`n8n-node ${node.cls}`}>{node.icon}</div>
                <div className="fn-label">{node.label}</div>
                <div className="fn-sub">{node.sub}</div>
              </div>
              {i < NODES.length - 1 && (
                <Connector id={`c${i + 1}`} delay={(0.36 * i).toFixed(2)} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="process-steps stagger-children reveal" ref={steps}>
        {STEPS.map((step) => (
          <div className="ps" key={step.n}>
            <div className="ps-n">{step.n}</div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
