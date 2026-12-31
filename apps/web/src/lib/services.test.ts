import { describe, expect, it } from 'vitest';
import { defaultServices, formatDuration } from './services';

describe('formatDuration', () => {
  it('formata minutos, horas cheias e horas com minutos', () => {
    expect(formatDuration(30)).toBe('30 min');
    expect(formatDuration(60)).toBe('1h');
    expect(formatDuration(90)).toBe('1h30');
  });
});

describe('defaultServices', () => {
  it('traz banho, tosa e consulta com duração positiva', () => {
    expect(defaultServices.map((service) => service.id)).toEqual([
      'banho',
      'tosa',
      'consulta',
    ]);
    for (const service of defaultServices) {
      expect(service.durationMinutes).toBeGreaterThan(0);
    }
  });
});
