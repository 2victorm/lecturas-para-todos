export default function Loading({ text = 'Cargando...' }) {
  return (
    <p role="status" className="py-8 text-center text-slate-500 animate-pulse">
      {text}
    </p>
  );
}
