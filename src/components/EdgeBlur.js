import { useEffect, useRef } from "react";

// Alto máximo de cada franja, como proporción del alto de la ventana.
const MAX_SIZE = 0.16;

// Franjas que difuminan los bordes superior e inferior de la ventana solo al pasar
// de una sección a otra. Con una única sección a la vista no hay difuminado.
export function EdgeBlur() {
  const topRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll("main > section")];

    const update = () => {
      const height = window.innerHeight;
      // Cuánto ha entrado en la ventana la frontera entre dos secciones,
      // medido desde el borde más cercano (negativo si está fuera).
      const distances = sections.slice(1).map((section) => {
        const { top } = section.getBoundingClientRect();
        return Math.min(top, height - top);
      });
      const size = Math.min(Math.max(0, ...distances), height * MAX_SIZE);
      topRef.current.style.height = `${size}px`;
      bottomRef.current.style.height = `${size}px`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Cada capa es más intensa y está más pegada al borde que la anterior.
  const layers = [1, 2, 3, 4].map((layer) => <div key={layer} />);

  return (
    <>
      <div ref={topRef} className="edge-blur edge-blur-top" aria-hidden="true">
        {layers}
      </div>
      <div ref={bottomRef} className="edge-blur edge-blur-bottom" aria-hidden="true">
        {layers}
      </div>
    </>
  );
}
