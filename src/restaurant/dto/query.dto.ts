import { IsNumber, IsOptional, IsString, IsBoolean, IsInt } from 'class-validator';
import { Type } from 'class-transformer';

export class QueryDto {
  lat!: number;
  lng!: number;
  open_now?: boolean | string;
  cuisine?: string;
  price_level?: number;
}
