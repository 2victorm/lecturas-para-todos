// Contenedor centrado reutilizado por el encabezado, el pie y las páginas.
export default function Container({ as: Tag = 'div', className = '', children }) {
  return <Tag className={`mx-auto max-w-6xl px-4 ${className}`.trim()}>{children}</Tag>;
}
