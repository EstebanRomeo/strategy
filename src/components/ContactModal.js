import React, { useEffect, useRef } from "react";
import "./ContactModal.css";

export default function ContactModal({ isOpen, onClose, onSubmit, status, errorMsg }) {
  const overlayRef = useRef();

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    onSubmit(data, e.target);
  };

  const handlePhoneKeyDown = (e) => {
    const allowed = /^[0-9+\-() ]$/;
    if (e.key.length === 1 && !allowed.test(e.key)) e.preventDefault();
  };

  return (
    <div className="modal-overlay" ref={overlayRef} onClick={handleOverlayClick}>
      <div className="modal-box" role="dialog" aria-modal="true">

        {/* Header */}
        <div className="modal-header">
          <div>
            <div className="modal-tag">Diagnóstico gratuito</div>
            <h2 className="modal-title">Contanos sobre tu empresa</h2>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Cerrar">✕</button>
        </div>

        {/* Success state */}
        {status === "success" ? (
          <div className="modal-success">
            <div className="success-icon">✓</div>
            <h3>¡Mensaje enviado!</h3>
            <p>Te respondemos en menos de 48hs para coordinar el diagnóstico.</p>
            <button className="btn-fill" onClick={onClose}>Cerrar</button>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit} noValidate>

            {/* Row: nombre + empresa */}
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="nombre">Nombre *</label>
                <input
                  id="nombre" name="nombre" type="text"
                  placeholder="Juan García"
                  required autoFocus
                  maxLength={100}
                  autoComplete="name"
                />
              </div>
              <div className="form-field">
                <label htmlFor="empresa">Empresa *</label>
                <input
                  id="empresa" name="empresa" type="text"
                  placeholder="Mi Empresa S.A."
                  required
                  maxLength={100}
                  autoComplete="organization"
                />
              </div>
            </div>

            {/* Row: email + teléfono */}
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="email">Email *</label>
                <input
                  id="email" name="email" type="email"
                  placeholder="juan@empresa.com"
                  required
                  maxLength={150}
                  autoComplete="email"
                />
              </div>
              <div className="form-field">
                <label htmlFor="telefono">Teléfono</label>
                <input
                  id="telefono" name="telefono" type="tel"
                  placeholder="+54 9 11 1234-5678"
                  maxLength={20}
                  autoComplete="tel"
                  onKeyDown={handlePhoneKeyDown}
                />
              </div>
            </div>

            {/* Mensaje */}
            <div className="form-field">
              <label htmlFor="mensaje">
                ¿Qué problema querés resolver? <span className="optional">(opcional)</span>
              </label>
              <textarea
                id="mensaje" name="mensaje"
                placeholder="Ej: Tenemos muchos procesos manuales en ventas y no hay visibilidad de lo que pasa cuando el dueño no está..."
                rows={4}
                maxLength={1000}
              />
            </div>

            {/* Error — ahora muestra el mensaje específico */}
            {status === "error" && (
              <p className="form-error">
                {errorMsg || "Hubo un problema al enviar. Intentá de nuevo."}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="btn-fill modal-submit"
              disabled={status === "loading"}
            >
              {status === "loading" ? (
                <><span className="spinner" /> Enviando...</>
              ) : (
                <>Enviar mensaje <span className="arr">→</span></>
              )}
            </button>

            <p className="form-note">
              * Campos obligatorios. No compartimos tu información con terceros.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}