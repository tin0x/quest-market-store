import { describe, expect, test } from 'vitest';
import generateRandomPrice from './generateRandomPrice';

describe('generateRandomPrice', () => {
  test('returns price within the specified range', () => {
    const price = Number(generateRandomPrice(15, 100, 500));

    expect(price).toBeGreaterThanOrEqual(100);
    expect(price).toBeLessThanOrEqual(500);
  });

  test('returns the same price for the same id', () => {
    const firstPrice = generateRandomPrice(15, 100, 500);
    const secondPrice = generateRandomPrice(15, 100, 500);

    expect(firstPrice).toBe(secondPrice);
  });

  test('returns a price with two decimal places', () => {
    const price = generateRandomPrice(15, 100, 500);

    expect(price).toMatch(/^\d+\.\d{2}$/);
  });
});
