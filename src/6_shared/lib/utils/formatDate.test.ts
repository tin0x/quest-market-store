import formatDate from '@shared/lib/utils/formatDate';
import { describe, expect, test } from 'vitest';

describe('formatDate', () => {
  const date = '2026-04-04T20:12';

  test.each([
    [date, undefined, undefined, 'Apr 4, 2026'],
    [date, true, undefined, 'Apr 4, 2026, 8 PM'],
    [date, undefined, true, 'Apr 4, 2026, 12'],
    [date, true, true, 'Apr 4, 2026, 8:12 PM'],
  ])('returns various date formats', (date, isHour, isMinute, expected) => {
    expect(formatDate(date, isHour, isMinute)).toBe(expected);
  });
});
