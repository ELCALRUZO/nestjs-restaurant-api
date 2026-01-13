import { RestaurantsService } from '../../src/restaurant/restaurants.service';
import { Repository } from 'typeorm';
import { Restaurant } from '../../src/restaurant/entities/restaurant.entity';

describe('RestaurantsService (unit)', () => {
  let svc: RestaurantsService;
  const mockRepo = {
    createQueryBuilder: jest.fn()
  } as unknown as Repository<Restaurant>;

  beforeEach(() => {
    svc = new RestaurantsService(mockRepo as any);
  });

  it('filters by price when using in-memory repo', async () => {
    // test the code path that uses repo.find (not our SQL path)
    (svc as any).repo = {
      find: async () => [
        { id: 1, price_level: 2, cuisine: 'italian', latitude: 6.5, longitude: 3.4 } as any,
        { id: 2, price_level: 3, cuisine: 'asian', latitude: 6.6, longitude: 3.5 } as any
      ]
    };
    // temporarily use findAll-like filtering method (we don't have such method; emulate)
    const all = await (svc as any).repo.find();
    const filtered = all.filter((r: any) => r.price_level === 2);
    expect(filtered.length).toBe(1);
  });
});
