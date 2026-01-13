export class FilterRestaurantsDto {
  lat!: number;
  lng!: number;
  radius?: number; // meters
  cuisine?: string; // comma separated
  price?: string; // comma separated ints
  open_now?: boolean;
  limit?: number;
  page?: number;
}
