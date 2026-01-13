CREATE TABLE IF NOT EXISTS restaurants (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  cuisine TEXT,
  price_level INT,
  opens_at TIME,
  closes_at TIME,
  is_closed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT now()
);

TRUNCATE TABLE restaurants;

INSERT INTO restaurants (name, address, latitude, longitude, cuisine, price_level, opens_at, closes_at) VALUES
('Sunrise Grill', 'Ikeja', 6.5970, 3.3541, 'grill', 2, '08:00', '22:00'),
('Blue Lagoon', 'Victoria Island', 6.4281, 3.4215, 'seafood', 3, '11:00', '23:00'),
('Noodle House', 'Lekki', 6.4498, 3.4683, 'asian', 1, '10:00', '21:00'),
('Late Night Shawarma', 'Yaba', 6.5120, 3.3867, 'middle-eastern', 1, '18:00', '04:00'),
('Fine Dine Plaza', 'Ikoyi', 6.4390, 3.4436, 'french', 4, '12:00', '23:00'),
('OpenAll Cafe', 'Festac', 6.5022, 3.2976, 'cafe', 2, NULL, NULL);

CREATE INDEX IF NOT EXISTS idx_restaurants_lat_lon ON restaurants (latitude, longitude);
