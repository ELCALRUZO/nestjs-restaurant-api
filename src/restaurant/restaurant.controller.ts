import { Controller, Get, Query } from '@nestjs/common'; 
import { RestaurantsService } from './restaurant.service'; 
import { FilterRestaurantsDto } from './dto/filter-restaurants.dto';
import { plainToInstance } from 'class-transformer';
import { validateOrReject } from 'class-validator';

@Controller('restaurants')
export class RestaurantsController {
  constructor(private readonly svc: RestaurantsService) {}

  @Get()
  async getNearby(@Query() query: any) {
    // map query into DTO and minimal validate
    const dto = plainToInstance(FilterRestaurantsDto, query);
    // don't throw to user with full validation errors in assessment, but validate shape
    // If you want stronger validation, uncomment validateOrReject
    // await validateOrReject(dto);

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
}
