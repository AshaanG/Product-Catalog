-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2),
    category_id INT REFERENCES categories(id)
);

-- Insert categories
INSERT INTO categories (name) VALUES
  ('Electronics'),
  ('Home Appliances'),
  ('Books'),
  ('Furniture');

-- Insert products
INSERT INTO products (name, description, price, category_id) VALUES
  ('Bluetooth Headphones', 'Wireless over-ear headphones with noise cancellation and 30-hour battery life.', 9500.00, 1),
  ('Smart LED TV 42"', 'Full HD LED Smart TV with built-in streaming apps and voice control.', 72500.00, 1),
  ('Microwave Oven', '23L solo microwave with quick defrost and express cooking functions.', 18500.00, 2),
  ('Refrigerator 180L', 'Single-door energy-efficient fridge with built-in stabilizer.', 41000.00, 2),
  ('The Alchemist', 'A novel by Paulo Coelho about a young shepherd’s journey to find treasure.', 1200.00, 3),
  ('Atomic Habits', 'James Clear''s bestselling book on building better habits and breaking bad ones.', 1450.00, 3),
  ('Ergonomic Office Chair', 'Adjustable mesh back office chair with lumbar support and swivel wheels.', 15800.00, 4),
  ('Wooden Study Table', 'Modern wooden desk with drawer and cable management, ideal for small spaces.', 22200.00, 4),
  ('Electric Kettle 1.5L', 'Stainless steel kettle with auto shut-off and boil-dry protection.', 3750.00, 2),
  ('Portable Bluetooth Speaker', 'Compact waterproof speaker with 12-hour playback and deep bass.', 5200.00, 1),
  ('Floor Lamp', 'Sleek modern lamp with adjustable brightness and a linen shade.', 6900.00, 4),
  ('Kindle Paperwhite', 'E-reader with 6.8" display, adjustable warm light, and waterproof design.', 30500.00, 3);