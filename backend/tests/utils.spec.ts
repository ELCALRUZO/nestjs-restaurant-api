import { haversineDistanceKm, isOpenNow } from '../../src/restaurant/util/distance.util';

describe('Utils', () => {
  it('calculates distance correctly', () => {
    const dist = haversineDistanceKm(40.7128, -74.006, 40.7139, -74.0075);
    expect(dist).toBeGreaterThan(0);
  });

  it('checks open now correctly', () => {
    const hours = { open: '00:00', close: '23:59' };
    expect(isOpenNow(hours.open,hours.close,hours.close)).toBe(true);
  });
});
