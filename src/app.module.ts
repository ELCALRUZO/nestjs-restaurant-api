import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { RestaurantsModule } from './restaurant/restaurants.module';
import { Restaurant } from './restaurant/entities/restaurant.entity';

@Module({
  imports: [
    // Load .env variables globally
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Database connection
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 5432),
        username: config.get<string>('DB_USERNAME', 'postgres'),
        password: config.get<string>('DB_PASSWORD', 'postgres'),
        database: config.get<string>('DB_DATABASE', 'restaurantsdb'),
        entities: [Restaurant],
        synchronize: config.get<string>('NODE_ENV') !== 'production', // safer for dev
        logging: config.get<string>('DB_LOGGING') === 'true',
      }),
    }),

    RestaurantsModule,
  ],
})
export class AppModule {}
