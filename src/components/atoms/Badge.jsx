// Colores disponibles para la etiqueta; así se evita repetir las clases de Tailwind.
const variants = {
  warning: 'bg-amber-100 text-amber-800',
  success: 'bg-emerald-100 text-emerald-800',
  neutral: 'bg-slate-100 text-slate-700',
};

export default function Badge({ variant = 'neutral', className = '', children }) {
  return <span className={`badge ${variants[variant]} ${className}`.trim()}>{children}</span>;
}
