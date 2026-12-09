import checkGameReleased from '@entities/game/lib/checkGameReleased';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

describe('checkGameReleased', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test('returns true if game is released', () => {
    vi.setSystemTime(new Date('2026-12-10T10:00:00'));
    expect(checkGameReleased('2026-11-09T15:00:00')).toBe(true);
  });

  test('returns false if game is not released', () => {
    vi.setSystemTime('2026-12-10T10:00:00');
    expect(checkGameReleased('2026-12-11T10:00:00')).toBe(false);
  });

	test('returns false if value is null', () => {
		expect(checkGameReleased(null)).toBe(false);
	})
});
