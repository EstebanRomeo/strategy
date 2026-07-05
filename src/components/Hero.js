import React from "react";
import useTextPressure, { splitChars } from "../hooks/useTextPressure";
import useMagnet from "../hooks/useMagnet";
import heroImg from "../assets/hero.png";
import heroImg2 from "../assets/hero3.png";
import { useState } from "react";
import ContactModal from "./ContactModal";
import useEmailJS from "../hooks/useEmailJS";

export default function Hero() {
  const headlineRef = useTextPressure();
  const ctaMagnet = useMagnet();
  const [modalOpen, setModalOpen] = useState(false);
  const { status, errorMsg, send, reset } = useEmailJS();

const handleClose = () => {
  setModalOpen(false);
  setTimeout(reset, 300); // resetea después de que cierre la animación
};


  
  return (
    <section className="hero">
      {/* Ribbons background (ReactBits) */}
      <div className="ribbons">
        <div className="ribbon"></div>
        <div className="ribbon"></div>
        <div className="ribbon"></div>
      </div>

      {/* STRATEGY word — z:1 behind image */}
      <div className="hero-word">
        <span>STRATEGY</span>
      </div>

      {/* Hero image — z:2, mix-blend:multiply removes white bg */}
      <img className="hero-image" src={heroImg} alt="Strategy" />
      <img className="hero-image2" src={heroImg2} alt="Strategy" />

      {/* Left content — z:10 */}
      <div className="hero-content">
        <div className="tag">Transformación digital</div>

        {/* TextPressure headline */}
        <h1 className="hero-h1 pressure-text" ref={headlineRef}>
          {splitChars("El ", "a")}
          <em>como</em>
          {splitChars(" ya lo resuelve la maquina. El ", "c")}
          <em>hacia donde</em>
          {splitChars(" todavia lo pones vos.", "c")}
        </h1>

        <p className="hero-sub">
          No vendemos webs ni bots. Vendemos empresas más eficientes y
          preparadas para crecer. La tecnología es el medio — tu crecimiento
          es el objetivo.
        </p>

        <div className="rating">
          <span className="stars">★★★★★</span> +40 empresas acompañadas
        </div>

        <div className="ctas">
          <button
            type="button"
            className="btn-fill mag"
            ref={ctaMagnet.ref}
            onMouseMove={ctaMagnet.onMouseMove}
            onMouseLeave={ctaMagnet.onMouseLeave}
            onClick={() => setModalOpen(true)}
          >
          Agendar diagnóstico <span className="arr">→</span>
        </button>
        </div>

        <div className="hero-partners">
          <span className="pt">Usamos</span>
          <div className="partner-chip">OpenAI</div>
          <div className="partner-chip">Google</div>
          <div className="partner-chip">n8n</div>
          <div className="partner-chip">Make</div>
          <div className="partner-chip">Meta</div>
        </div>
      </div>

      {/* Floating card */}
      <div className="float-card">
        <div className="fc-icon">⚡</div>
        <div className="fc-text">
          <b>Diagnóstico gratuito</b>Respondemos en 48hs.
        </div>
      </div>


      <ContactModal
        isOpen={modalOpen}
        onClose={handleClose}
        onSubmit={send}
        status={status}
        errorMsg={errorMsg}
      />
    </section>
  );
}
