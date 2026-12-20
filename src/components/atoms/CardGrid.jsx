// Grilla responsiva para listas de tarjetas (libros y usuarios).
export default function CardGrid({ children }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}
