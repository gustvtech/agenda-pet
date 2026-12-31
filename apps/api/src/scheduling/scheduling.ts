/**
 * Regra central da agenda: dois atendimentos do mesmo profissional não
 * podem se sobrepor. Intervalos são semiabertos [início, fim), então um
 * atendimento que começa exatamente quando o anterior termina é válido.
 * Horários em minutos desde a meia-noite, para a regra não depender de
 * fuso nem de `Date`.
 */
export interface TimeRange {
  startMinutes: number;
  durationMinutes: number;
}

export function endMinutes(range: TimeRange): number {
  return range.startMinutes + range.durationMinutes;
}

export function rangesOverlap(a: TimeRange, b: TimeRange): boolean {
  return a.startMinutes < endMinutes(b) && b.startMinutes < endMinutes(a);
}

export function findConflict(
  candidate: TimeRange,
  existing: readonly TimeRange[],
): TimeRange | undefined {
  return existing.find((range) => rangesOverlap(candidate, range));
}
