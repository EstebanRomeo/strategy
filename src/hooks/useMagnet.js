import { useRef } from "react";

/**
 * Replica el efecto ReactBits "Magnet": el elemento se desplaza levemente
 * hacia el cursor mientras el mouse está encima, y vuelve a su lugar al salir.
 */
export default function useMagnet() {
  const ref = useRef(null);

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.3;
    const y = (e.clientY - r.top - r.height / 2) * 0.3;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
  };

  return { ref, onMouseMove, onMouseLeave };
}
