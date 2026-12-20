import { Link } from 'react-router';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-ink-900 via-brand-700 to-brand-600 px-4 py-16 text-center text-white sm:py-24">
      <h1 className="text-3xl font-bold sm:text-5xl">Lecturas para Todos</h1>
      <p className="mx-auto mt-4 max-w-xl text-slate-200">
        Consulta qué usuarios tienen libros en préstamo y revisa la disponibilidad de copias por
        género literario.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link to="/usuarios" className="btn-primary bg-white !text-brand-700 hover:!bg-brand-50">
          Ver usuarios y préstamos
        </Link>
        <Link to="/libros" className="btn-secondary">
          Ver libros por género
        </Link>
      </div>
    </section>
  );
}
