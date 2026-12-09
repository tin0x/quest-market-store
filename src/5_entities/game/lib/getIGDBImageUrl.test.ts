import { describe, expect, test } from 'vitest';
import getIGDBImageUrl from './getIGDBImageUrl';

describe('getIGDBImageUrl', () => {
  test('converts protocol-relative URL and replaces image size', () => {
    const url = '//images.igdb.com/igdb/image/upload/t_thumb/co1abc.jpg';

    expect(getIGDBImageUrl(url)).toBe('https://images.igdb.com/igdb/image/upload/t_1080p/co1abc.jpg');
  });

  test('uses custom image size', () => {
    const url = '//images.igdb.com/igdb/image/upload/t_thumb/co1abc.jpg';

    expect(getIGDBImageUrl(url, 't_cover_big')).toBe(
      'https://images.igdb.com/igdb/image/upload/t_cover_big/co1abc.jpg',
    );
  });

  test('returns empty string when URL is null', () => {
    expect(getIGDBImageUrl(null)).toBe('');
  });
});
