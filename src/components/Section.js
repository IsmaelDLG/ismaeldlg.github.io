// Sección que ocupa como mínimo el alto de la ventana y centra su contenido en vertical.
export function Section({ className = "", ...props }) {
  return (
    <section
      className={`flex min-h-[100svh] flex-col justify-center py-32 sm:py-24 ${className}`}
      {...props}
    />
  );
}
