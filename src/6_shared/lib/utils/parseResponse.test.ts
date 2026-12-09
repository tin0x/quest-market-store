import { parseResponse } from '@shared/lib/utils/parseResponse';
import { describe, expect, test } from 'vitest';
import z from 'zod';

describe('parseResponse', () => {
  const schema = z.object({
    name: z.string(),
    age: z.number(),
  });

  test('returns parsed data when data is valid', () => {
    const data = { name: 'Alex', age: 25 };

    const result = parseResponse(schema, data);

    expect(result).toEqual({
      data,
    });
  });

  test('returns validation error when data is invalid', () => {
    const data = { name: 'Alex', age: '25' };

    const result = parseResponse(schema, data);

    expect(result).toHaveProperty('error');
    expect(result).toMatchObject({
      error: {
        status: 'VALIDATION_ERROR',
      },
    });
  });
});