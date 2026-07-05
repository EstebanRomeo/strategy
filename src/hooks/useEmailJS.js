import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

const SERVICE_ID  = "strategy-services";
const TEMPLATE_ID = "template_mxhspig";
const PUBLIC_KEY  = "OxSvSd9RwXysyxomM";

// ── Sanitización ───────────────────────────────────────────────
function sanitizeText(value) {
  if (typeof value !== "string") return "";
  return value
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/`/g, "&#x60;")
    .replace(/\//g, "&#x2F;")
    .trim()
    .slice(0, 1000);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  if (!phone) return true;
  return /^[+\d\s\-().]{6,20}$/.test(phone);
}
// ──────────────────────────────────────────────────────────────

export default function useEmailJS() {
  const [status, setStatus]     = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const lastSent                = useRef(0);

  useEffect(() => {
    emailjs.init(PUBLIC_KEY);
  }, []);

  const send = async (data, formEl) => {
    // Rate limiting — 30s entre envíos
    const now = Date.now();
    if (now - lastSent.current < 30000) {
      setErrorMsg("Esperá unos segundos antes de volver a enviar.");
      setStatus("error");
      return;
    }

    // Validaciones
    if (!data.nombre?.trim()) {
      setErrorMsg("El nombre es obligatorio.");
      setStatus("error");
      return;
    }
    if (!data.empresa?.trim()) {
      setErrorMsg("El nombre de la empresa es obligatorio.");
      setStatus("error");
      return;
    }
    if (!isValidEmail(data.email)) {
      setErrorMsg("El email no tiene un formato válido.");
      setStatus("error");
      return;
    }
    if (!isValidPhone(data.telefono)) {
      setErrorMsg("El teléfono solo puede contener números, espacios y + - ( )");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    // Sanitizá cada campo antes de enviar
    const clean = {
      nombre:   sanitizeText(data.nombre),
      empresa:  sanitizeText(data.empresa),
      email:    sanitizeText(data.email),
      telefono: sanitizeText(data.telefono) || "No especificado",
      mensaje:  sanitizeText(data.mensaje)  || "Sin mensaje adicional",
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, clean);
      lastSent.current = Date.now();
      setStatus("success");
      formEl?.reset();
    } catch (err) {
      console.error("EmailJS error:", JSON.stringify(err));
      setErrorMsg("Hubo un problema al enviar. Intentá de nuevo o escribinos directamente.");
      setStatus("error");
    }
  };

  const reset = () => {
    setStatus("idle");
    setErrorMsg("");
  };

  return { status, errorMsg, send, reset };
}