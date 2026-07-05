import { useEffect, useRef } from "react";

/**
 * Replica el efecto ReactBits "TextPressure": cada caracter dentro del
 * elemento cambia su font-weight según la distancia del mouse.
 * Ignora los caracteres dentro de <em> (para no romper el estilo "menos").
 */
export default function useTextPressure() {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const chars = el.querySelectorAll(".char");
    let mx = 0;
    let my = 0;
    let frame;

    const handleMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const update = () => {
      chars.forEach((c) => {
        const r = c.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dist = Math.hypot(mx - cx, my - cy);
        const max = 350;
        const t = Math.max(0, 1 - dist / max);
        c.style.fontWeight = Math.round(200 + t * 700);
      });
      frame = requestAnimationFrame(update);
    };

    document.addEventListener("mousemove", handleMouseMove);
    frame = requestAnimationFrame(update);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return containerRef;
}

/**
 * Convierte un string en un arreglo de <span className="char"> por caracter,
 * tal como hacía el script original al envolver los nodos de texto.
 */
export function splitChars(text, keyPrefix = "c") {
  return [...text].map((ch, i) => (
    // eslint-disable-next-line react/no-array-index-key
    <span className="char" key={`${keyPrefix}-${i}`}>
      {ch}
    </span>
  ));
}
