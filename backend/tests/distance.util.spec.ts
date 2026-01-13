import { haversineDistanceKm, isOpenNow } from './restaurant/util/distance.util'; 


describe('distance util', () => {
  it('same point yields near zero distance', () => {
    const d = haversineDistanceKm(6.5, 3.4, 6.5, 3.4);
    expect(d).toBeCloseTo(0, 3);
  });

  it('distance between two different points > 0', () => {
    const d = haversineDistanceKm(6.5, 3.4, 6.6, 3.5);
    expect(d).toBeGreaterThan(1e-3);
  });
});

describe('isOpenNow util', () => {
  it('handles standard interval', () => {
    expect(isOpenNow('08:00', '20:00', '12:00')).toBe(true);
    expect(isOpenNow('08:00', '20:00', '07:00')).toBe(false);
  });

  it('handles overnight interval', () => {
    expect(isOpenNow('18:00', '04:00', '19:00')).toBe(true);
    expect(isOpenNow('18:00', '04:00', '03:00')).toBe(true);
    expect(isOpenNow('18:00', '04:00', '12:00')).toBe(false);
  });

  it('NULL schedule treated as open', () => {
    expect(isOpenNow(null, null, '12:00')).toBe(true);
  });
});
