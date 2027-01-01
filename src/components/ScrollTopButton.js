import { useEffect, useState } from "react";

// Botón fijo para volver al inicio. Aparece tras bajar media pantalla.
export function ScrollTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight / 2);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      // El desplazamiento suave lo define el CSS de html, que respeta "reducir movimiento".
      onClick={() => window.scrollTo(0, 0)}
      className={`fixed bottom-6 right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface text-heading transition-all duration-300 hover:border-line-hover hover:bg-surface-hover hover:text-mint print:hidden ${
        visible ? "" : "invisible opacity-0"
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M10 16V4M5 9l5-5 5 5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
