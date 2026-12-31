import { describe, expect, it } from 'vitest';
import { findConflict, rangesOverlap } from './scheduling';

describe('rangesOverlap', () => {
  it('detecta sobreposição parcial', () => {
    expect(
      rangesOverlap(
        { startMinutes: 540, durationMinutes: 60 },
        { startMinutes: 570, durationMinutes: 60 },
      ),
    ).toBe(true);
  });

  it('aceita atendimento colado no fim do anterior', () => {
    expect(
      rangesOverlap(
        { startMinutes: 540, durationMinutes: 60 },
        { startMinutes: 600, durationMinutes: 30 },
      ),
    ).toBe(false);
  });

  it('aceita horários distantes', () => {
    expect(
      rangesOverlap(
        { startMinutes: 540, durationMinutes: 30 },
        { startMinutes: 660, durationMinutes: 30 },
      ),
    ).toBe(false);
  });
});

describe('findConflict', () => {
  it('devolve o atendimento conflitante ou undefined', () => {
    const existing = [
      { startMinutes: 540, durationMinutes: 60 },
      { startMinutes: 660, durationMinutes: 45 },
    ];
    expect(
      findConflict({ startMinutes: 690, durationMinutes: 30 }, existing),
    ).toEqual(existing[1]);
    expect(
      findConflict({ startMinutes: 600, durationMinutes: 60 }, existing),
    ).toBeUndefined();
  });
});
