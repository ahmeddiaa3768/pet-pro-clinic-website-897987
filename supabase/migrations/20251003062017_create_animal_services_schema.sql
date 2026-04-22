/*
  # Animal Health & Pet Services Platform Schema

  ## Overview
  This migration sets up the database schema for an animal health and pet services platform
  with support for multiple service categories, products, and services.

  ## New Tables
  
  ### `categories`
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Category name (e.g., "Animal Parks & Zoo", "Cats & Dogs")
  - `description` (text) - Category description
  - `icon` (text) - Icon identifier for the category
  - `slug` (text, unique) - URL-friendly identifier
  - `created_at` (timestamptz) - Creation timestamp

  ### `products`
  - `id` (uuid, primary key) - Unique identifier
  - `category_id` (uuid, foreign key) - References categories table
  - `name` (text) - Product/service name
  - `description` (text) - Product description
  - `price` (numeric) - Product price
  - `image_url` (text) - Product image URL
  - `in_stock` (boolean) - Stock availability
  - `featured` (boolean) - Whether product is featured
  - `created_at` (timestamptz) - Creation timestamp

  ## Security
  - Enable RLS on all tables
  - Add public read policies for categories and products
  - Categories and products are publicly readable for browsing
  
  ## Notes
  1. All tables use UUID primary keys with automatic generation
  2. Timestamps default to current time
  3. Boolean fields have sensible defaults
  4. Foreign key constraints ensure referential integrity
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  icon text DEFAULT 'package',
  slug text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text DEFAULT '',
  price numeric(10, 2) DEFAULT 0,
  image_url text DEFAULT '',
  in_stock boolean DEFAULT true,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Categories are publicly readable"
  ON categories FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Categories are publicly readable for authenticated users"
  ON categories FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Products are publicly readable"
  ON products FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Products are publicly readable for authenticated users"
  ON products FOR SELECT
  TO authenticated
  USING (true);

-- Insert initial categories
INSERT INTO categories (name, description, icon, slug) VALUES
  ('Animal Health', 'Comprehensive veterinary care and health products for all animals', 'heart-pulse', 'animal-health'),
  ('Animal Parks & Zoo', 'Professional zoo management and park services', 'trees', 'animal-parks-zoo'),
  ('Cats & Dogs', 'Premium products and services for your feline and canine companions', 'dog', 'cats-dogs'),
  ('Horses & Riding', 'Equestrian supplies and professional riding services', 'horse', 'horses-riding'),
  ('Pet Services', 'Grooming, training, and boarding services for all pets', 'scissors', 'pet-services'),
  ('Pet Stores', 'Your one-stop shop for all pet supplies and accessories', 'shopping-bag', 'pet-stores')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample featured products
INSERT INTO products (category_id, name, description, price, image_url, featured) 
SELECT 
  c.id,
  'Premium Pet Health Check',
  'Comprehensive health examination including vaccinations and wellness screening',
  89.99,
  'https://images.pexels.com/photos/6235657/pexels-photo-6235657.jpeg',
  true
FROM categories c WHERE c.slug = 'animal-health'
ON CONFLICT DO NOTHING;

INSERT INTO products (category_id, name, description, price, image_url, featured)
SELECT 
  c.id,
  'Professional Dog Training',
  'Expert training programs for obedience and behavioral development',
  299.99,
  'https://images.pexels.com/photos/2253275/pexels-photo-2253275.jpeg',
  true
FROM categories c WHERE c.slug = 'cats-dogs'
ON CONFLICT DO NOTHING;

INSERT INTO products (category_id, name, description, price, image_url, featured)
SELECT 
  c.id,
  'Equestrian Riding Lessons',
  'Professional riding instruction for all skill levels',
  150.00,
  'https://images.pexels.com/photos/1996333/pexels-photo-1996333.jpeg',
  true
FROM categories c WHERE c.slug = 'horses-riding'
ON CONFLICT DO NOTHING;