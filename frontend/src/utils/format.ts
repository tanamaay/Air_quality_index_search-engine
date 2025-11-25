export function formatDateTime(value?: string, timezone?: string) {
  if (!value) return 'Unknown';
  try {
    const date = new Date(value);
    return date.toLocaleString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      day: 'numeric',
      month: 'short',
      timeZoneName: timezone ? 'short' : undefined
    });
  } catch {
    return value;
  }
}

export function formatNumber(value: number | null, unit = '') {
  if (value === null || Number.isNaN(value)) return '—';
  return `${value}${unit ? ` ${unit}` : ''}`;
}

