import { describe, expect, test } from 'vitest';
import { getRelativeCoords, isRobotAtCoords } from './hitbox';

describe('getRelativeCoords', () => {
  const rect = { left: 100, top: 50, width: 1000, height: 2000 };

  test('maps the top-left corner of the image to (0, 0)', () => {
    expect(getRelativeCoords({ x: 100, y: 50 }, rect)).toEqual({
      relX: 0,
      relY: 0,
    });
  });

  test('maps a point inside the image proportionally', () => {
    expect(getRelativeCoords({ x: 350, y: 550 }, rect)).toEqual({
      relX: 0.25,
      relY: 0.25,
    });
  });

  test('handles negative rect offsets from scrolling', () => {
    const scrolledRect = {
      left: -200,
      top: -300,
      width: 1000,
      height: 2000,
    };
    expect(getRelativeCoords({ x: 50, y: 100 }, scrolledRect)).toEqual({
      relX: 0.25,
      relY: 0.2,
    });
  });
});

describe('isRobotAtCoords', () => {
  const robot = { relX: 0.5, relY: 0.5, marginX: 0.01, marginY: 0.02 };

  test('returns true when inside the hitbox', () => {
    expect(isRobotAtCoords({ relX: 0.505, relY: 0.49 }, robot)).toBe(true);
  });

  test('returns false when outside either margin', () => {
    expect(isRobotAtCoords({ relX: 0.52, relY: 0.5 }, robot)).toBe(false);
    expect(isRobotAtCoords({ relX: 0.5, relY: 0.53 }, robot)).toBe(false);
  });

  test('treats edges of the hitbox as misses', () => {
    expect(isRobotAtCoords({ relX: 0.51, relY: 0.5 }, robot)).toBe(false);
  });
});
