// Elimina tags HTML y caracteres peligrosos
export function sanitizeText(value) {
  if (typeof value !== "string") return "";

  return value
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/`/g, "&#x60;")
    .replace(/\//g, "&#x2F;")
    .trim()
    .slice(0, 1000); // longitud máxima por campo
}

// Valida email con regex básico
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Valida teléfono — solo números, espacios, +, -, ()
export function isValidPhone(phone) {
  if (!phone) return true; // es opcional
  return /^[+\d\s\-().]{6,20}$/.test(phone);
}