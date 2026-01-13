import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'restaurants' })
export class Restaurant {
  id!: number;
  name!: string;
  address!: string;
  latitude!: number;
  longitude!: number;
  cuisine!: string;
  price_level!: number;
  opens_at!: string | null;
  closes_at!: string | null;
  is_closed!: boolean;
}

