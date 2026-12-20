import Badge from '../atoms/Badge';

// Resumen de copias de un libro: prestadas, disponibles y total.
export default function CopyBadges({ loaned, available, total }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2 text-sm">
      <Badge variant="warning">Prestadas: {loaned}</Badge>
      <Badge variant="success">Disponibles: {available}</Badge>
      <Badge>Total: {total}</Badge>
    </div>
  );
}
