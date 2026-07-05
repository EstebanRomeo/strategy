import { useEffect, useRef } from "react";

/**
 * Replica el comportamiento del IntersectionObserver original:
 * agrega la clase "in" a cualquier elemento con className "reveal"
 * o "stagger-children" cuando entra en el viewport.
 *
 * Uso: const ref = useReveal(); <div ref={ref} className="reveal">...</div>
 */
export default function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    io.observe(el);

    return () => io.disconnect();
  }, []);

  return ref;
}
