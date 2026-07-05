import { useRef } from "react";

/**
 * Replica el efecto ReactBits "GlowCard": actualiza las variables CSS
 * --gx / --gy / --go sobre el propio elemento al mover el mouse.
 * Se usa directamente como handlers en el JSX (sin useEffect) porque
 * son eventos nativos de React (onMouseMove / onMouseLeave).
 */
export default function useGlowCard() {
  const ref = useRef(null);

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gx", `${e.clientX - r.left}px`);
    el.style.setProperty("--gy", `${e.clientY - r.top}px`);
    el.style.setProperty("--go", "1");
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--go", "0");
  };

  return { ref, onMouseMove, onMouseLeave };
}
