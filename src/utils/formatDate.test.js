import { formatDate } from './formatDate';

describe('formatDate', () => {
  test('convierte una fecha ISO a formato día-mes-año', () => {
    expect(formatDate('2026-12-20')).toBe('20-12-2026');
  });

  test('devuelve un guion cuando no hay fecha', () => {
    expect(formatDate(null)).toBe('—');
    expect(formatDate(undefined)).toBe('—');
  });
});
