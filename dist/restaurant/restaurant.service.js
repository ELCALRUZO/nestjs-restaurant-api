"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RestaurantsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const restaurant_entity_1 = require("./entities/restaurant.entity");
let RestaurantsService = class RestaurantsService {
    constructor(repo) {
        this.repo = repo;
    }
    async findNearby(params) {
        const { lat, lng, radiusMeters = 5000, cuisine, priceLevels, openNow, nowTime, limit = 20, page = 1 } = params;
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
};
exports.RestaurantsService = RestaurantsService;
exports.RestaurantsService = RestaurantsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(restaurant_entity_1.Restaurant)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], RestaurantsService);
//# sourceMappingURL=restaurant.service.js.map