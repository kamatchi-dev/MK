import { describe, expect, it } from 'vitest';
import { calculateAnniversary } from '@/lib/anniversary';

describe('Actual wedding date anniversary calculations', () => {
  it('does not invent a wedding date or allow future/invalid dates', () => {
    const now = new Date(2026, 11, 19);
    expect(calculateAnniversary('', now)).toBeNull();
    expect(calculateAnniversary('2027-01-01', now)).toBeNull();
    expect(calculateAnniversary('2026-02-30', now)).toBeNull();
  });
  it('calculates completed years, total months, and calendar days from the entered date', () => {
    const result = calculateAnniversary('2020-06-15', new Date(2023, 7, 15, 12));
    expect(result?.years).toBe(3);
    expect(result?.months).toBe(38);
    expect(result?.days).toBe(1156);
  });
  it('counts hours minutes and seconds until the next anniversary', () => {
    const result = calculateAnniversary('2020-06-15', new Date(2023, 5, 14, 22, 30, 15));
    expect(result?.remainingDays).toBe(0);
    expect(result?.hours).toBe(1);
    expect(result?.minutes).toBe(29);
    expect(result?.seconds).toBe(45);
  });
  it('celebrates today and rolls forward to next year', () => {
    const result = calculateAnniversary('2020-06-15', new Date(2023, 5, 15, 12));
    expect(result?.isToday).toBe(true);
    expect(result?.next.getFullYear()).toBe(2024);
  });
  it('uses February 28 for a leap-day wedding in a non-leap year', () => {
    const result = calculateAnniversary('2020-02-29', new Date(2023, 1, 27));
    expect(result?.next.getDate()).toBe(28);
    expect(result?.remainingDays).toBe(1);
  });
});
