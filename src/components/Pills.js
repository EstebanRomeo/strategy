import React from "react";
import useReveal from "../hooks/useReveal";

export default function Pills() {
  const reveal = useReveal();

  return (
    <section className="sec pill-sec" style={{ borderTop: "none" }}>
      <div className="pill-row reveal" ref={reveal}>
        <div className="wpill lt">Pensamos</div>
        <div className="wpill ac">Automatizamos</div>
        <div className="wpill dk">→</div>
        <div className="wpill fa">Crecemos</div>
      </div>
    </section>
  );
}
