import { describe, expect, test } from 'vitest';
import timeFormatter from './timeFormatter';

describe('timeFormatter', () => {
  test('formats zero', () => {
    expect(timeFormatter(0)).toBe('00:00:000');
  });

  test('formats minutes, seconds and milliseconds', () => {
    expect(timeFormatter(61234)).toBe('01:01:234');
    expect(timeFormatter(125000)).toBe('02:05:000');
  });

  test('keeps counting minutes past an hour', () => {
    expect(timeFormatter(3600000)).toBe('60:00:000');
  });
});
