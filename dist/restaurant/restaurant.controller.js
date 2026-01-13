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
exports.RestaurantsController = void 0;
const common_1 = require("@nestjs/common");
const restaurant_service_1 = require("./restaurant.service");
const filter_restaurants_dto_1 = require("./dto/filter-restaurants.dto");
const class_transformer_1 = require("class-transformer");
let RestaurantsController = class RestaurantsController {
    constructor(svc) {
        this.svc = svc;
    }
    async getNearby(query) {
        const dto = (0, class_transformer_1.plainToInstance)(filter_restaurants_dto_1.FilterRestaurantsDto, query);
        const cuisineArr = dto.cuisine ? dto.cuisine.split(',').map(s => s.trim()) : undefined;
        const priceArr = dto.price ? dto.price.split(',').map(s => parseInt(s, 10)) : undefined;
        return this.svc.findNearby({
            lat: Number(dto.lat),
            lng: Number(dto.lng),
            radiusMeters: dto.radius ? Number(dto.radius) : undefined,
            cuisine: cuisineArr,
            priceLevels: priceArr,
            openNow: String(dto.open_now) === 'true',
            limit: dto.limit ? Number(dto.limit) : 20,
            page: dto.page ? Number(dto.page) : 1
        });
    }
};
exports.RestaurantsController = RestaurantsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RestaurantsController.prototype, "getNearby", null);
exports.RestaurantsController = RestaurantsController = __decorate([
    (0, common_1.Controller)('restaurants'),
    __metadata("design:paramtypes", [restaurant_service_1.RestaurantsService])
], RestaurantsController);
//# sourceMappingURL=restaurant.controller.js.map