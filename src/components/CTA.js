import React from "react";
import useReveal from "../hooks/useReveal";
import useMagnet from "../hooks/useMagnet";
import { useState } from "react";
import ContactModal from "./ContactModal";
import useEmailJS from "../hooks/useEmailJS";


export default function CTA() {
  const reveal = useReveal();
  const magnet = useMagnet();
  const [modalOpen, setModalOpen] = useState(false);
const { status, send, reset } = useEmailJS();
const ctaMagnet = useMagnet();

const handleClose = () => {
  setModalOpen(false);
  setTimeout(reset, 300); // resetea después de que cierre la animación
};




  return (
    <section id="cta" className="sec cta-sec">
      <div className="aurora-blob a1"></div>
      <div className="aurora-blob a2"></div>
      <div className="aurora-blob a3"></div>
      <div className="cta-inner reveal" ref={reveal}>
        <div className="tag" style={{ justifyContent: "center" }}>
          Empecemos
        </div>
        <h2>
          Tu empresa puede trabajar <em>menos</em> y lograr más.
        </h2>
        <p>Conversemos sobre los procesos que te están frenando hoy.</p>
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
      <ContactModal
  isOpen={modalOpen}
  onClose={handleClose}
  onSubmit={send}
  status={status}
/>
    </section>
  );
}
