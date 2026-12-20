// Convierte "2026-12-20" en "20-12-2026" sin pasar por Date (evita desfases de zona horaria).
export function formatDate(isoDate) {
  if (!isoDate) {
    return '—';
  }
  const [year, month, day] = isoDate.split('-');
  return `${day}-${month}-${year}`;
}
