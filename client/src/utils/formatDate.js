const pad = (n) => String(n).padStart(2, '0');

function parseDateSafe(dt) {
  if (!dt) return new Date(NaN);
  // MySQL "YYYY-MM-DD HH:MM:SS" — parse as local time by replacing space with T
  if (typeof dt === 'string' && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(dt)) {
    return new Date(dt.replace(' ', 'T'));
  }
  return new Date(dt);
}

// Returns e.g. "08/04/2026 13:00"
export function formatDateTime(dt) {
  const d = parseDateSafe(dt);
  if (isNaN(d)) return '—';
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// Returns e.g. "08 de abril de 2026 às 13:00"
export function formatDateTimeLong(dt) {
  const d = parseDateSafe(dt);
  if (isNaN(d)) return '—';
  const datePart = d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  return `${datePart} às ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
