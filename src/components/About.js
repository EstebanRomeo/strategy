import React from "react";
import useReveal from "../hooks/useReveal";

export default function About() {
  const reveal = useReveal();

  return (
    <section id="acerca" className="sec">
      <div className="about-grid reveal" ref={reveal}>
        <div className="about-orb">
          Soluciones para empresas de todos los tamaños en todo el mundo
        </div>
        <div>
          <div className="tag">Quiénes somos</div>
          <h2 className="about-h" style={{ marginTop: "14px" }}>
            Ayudamos a las empresas a elevar su valor a través de{" "}
            <em>automatización, inteligencia artificial y desarrollo de software.</em>
          </h2>
          <div className="foot-row">
            <div className="socials">
              <a href="#">in</a>
              <a href="#">ig</a>
              <a href="#">x</a>
            </div>
            <a
              href="#cta"
              className="btn-outline"
              style={{ fontSize: "14px", padding: "12px 22px" }}
            >
              Sobre STRATEGY →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
