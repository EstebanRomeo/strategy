import React from "react";
import useReveal from "../hooks/useReveal";

export default function Vision() {
  const reveal = useReveal();

  return (
    <section id="vision" className="sec">
      <div className="vm-grid reveal" ref={reveal}>
        <div className="vm-block">
          <div className="tag">Visión</div>
          <p>
            Creemos que en los próximos años toda empresa deberá incorporar{" "}
            <strong>automatización e inteligencia artificial</strong> para
            seguir siendo competitiva. Queremos que cualquier negocio, sin
            importar su tamaño, pueda acceder a esa tecnología y usarla para
            crecer.
          </p>
        </div>
        <div className="vm-block">
          <div className="tag">Misión</div>
          <p>
            Diseñar soluciones tecnológicas que{" "}
            <strong>simplifiquen el trabajo</strong> de las empresas, eliminen
            tareas repetitivas y potencien el crecimiento mediante
            automatización, inteligencia artificial y desarrollo de software.
          </p>
        </div>
      </div>
    </section>
  );
}
