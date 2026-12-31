export interface ServiceOption {
  id: string;
  name: string;
  durationMinutes: number;
}

/** Serviços padrão exibidos na tela inicial; editáveis nas próximas etapas. */
export const defaultServices: readonly ServiceOption[] = [
  { id: 'banho', name: 'Banho', durationMinutes: 60 },
  { id: 'tosa', name: 'Tosa', durationMinutes: 90 },
  { id: 'consulta', name: 'Consulta', durationMinutes: 30 },
];

export function formatDuration(durationMinutes: number): string {
  if (durationMinutes < 60) return `${durationMinutes} min`;
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;
  return minutes === 0 ? `${hours}h` : `${hours}h${String(minutes).padStart(2, '0')}`;
}
