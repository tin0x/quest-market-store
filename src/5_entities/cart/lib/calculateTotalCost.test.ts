import calculateTotalCost from '@entities/cart/lib/calculateTotalCost';
import { expect, test } from 'vitest';

test('calculateTotalCost', () => {
  const cartList = [
    { id: 1, userId: 'sl21s', title: 'The Witcher', price: 50, createdAt: '2026-12-12T20:20:15', gameId: 414 },
    { id: 2, userId: 'sl22s', title: 'Need For Speed', price: 30, createdAt: '2026-12-12T20:20:16', gameId: 415 },
    { id: 3, userId: 'sl23s', title: 'Rayman', price: 15, createdAt: '2026-12-12T20:20:17', gameId: 416 },
  ];

  expect(calculateTotalCost(cartList)).toBe(95);
});
