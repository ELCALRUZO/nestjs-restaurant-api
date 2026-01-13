import { DataSourceOptions } from 'typeorm';
import { Restaurant } from './src/restaurant/entities/restaurant.entity';


const config: DataSourceOptions = {
type: 'postgres',
host: process.env.DB_HOST || 'localhost',
port: parseInt(process.env.DB_PORT || '5432'),
username: process.env.DB_USERNAME || 'postgres',
password: process.env.DB_PASSWORD || 'postgres',
database: process.env.DB_DATABASE || 'restaurantsdb',
synchronize: false,
logging: false,
entities: [Restaurant],
};


export default config;