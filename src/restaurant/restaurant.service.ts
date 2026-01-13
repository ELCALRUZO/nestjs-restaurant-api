import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Restaurant } from './entities/restaurant.entity';  

@Injectable()
export class RestaurantsService {
  constructor(@InjectRepository(Restaurant) private repo: Repository<Restaurant>) {}

  /**
   * Finds nearby restaurants with filters.
   * radiusMeters default 5000.
   */
  async findNearby(params: {
    lat: number;
    lng: number;
    radiusMeters?: number;
    cuisine?: string[];
    priceLevels?: number[];
    openNow?: boolean;
    nowTime?: string;
    limit?: number;
    page?: number;
  }) {
    const {
      lat, lng, radiusMeters = 5000, cuisine, priceLevels, openNow, nowTime, limit = 20, page = 1
    } = params;

    // Use SQL haversine approximation inside query for basic filtering (no PostGIS required)
    const radiusKm = radiusMeters / 1000;
    const distanceSql = `(
      6371 * acos(
        cos(radians(:lat)) * cos(radians(r.latitude)) * cos(radians(r.longitude) - radians(:lng)) +
        sin(radians(:lat)) * sin(radians(r.latitude))
      )
    )`;

    const qb = this.repo.createQueryBuilder('r')
      .addSelect(distanceSql, 'distance')
      .where(`${distanceSql} <= :radiusKm`, { lat, lng, radiusKm });

    if (cuisine && cuisine.length) {
      qb.andWhere('LOWER(r.cuisine) = ANY(:cuisines)', { cuisines: cuisine.map(c => c.toLowerCase()) });
    }

    if (priceLevels && priceLevels.length) {
      qb.andWhere('r.price_level = ANY(:priceLevels)', { priceLevels });
    }

    if (openNow) {
      const ct = nowTime || new Date().toTimeString().split(' ')[0];
      qb.andWhere(`(
        r.opens_at IS NULL OR r.closes_at IS NULL OR
        (
          (r.opens_at <= r.closes_at AND cast(:currentTime as time) BETWEEN r.opens_at AND r.closes_at)
          OR
          (r.opens_at > r.closes_at AND (cast(:currentTime as time) >= r.opens_at OR cast(:currentTime as time) <= r.closes_at))
        )
      )`, { currentTime: ct });
    }

    qb.orderBy('distance', 'ASC')
      .limit(limit)
      .offset((page - 1) * limit);

    const rows = await qb.getRawAndEntities();

    return rows.entities.map((ent, idx) => {
      const raw = rows.raw[idx];
      return {
        id: ent.id,
        name: ent.name,
        address: ent.address,
        latitude: ent.latitude,
        longitude: ent.longitude,
        cuisine: ent.cuisine,
        price_level: ent.price_level,
        distance_km: parseFloat(raw.distance)
      };
    });
  }
}
