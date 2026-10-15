#!/usr/bin/env bash
set -euo pipefail

CONTAINER="${DB_CONTAINER:-ordex_postgres}"
DB_USER="${DB_USER:-db_user}"
DB_NAME="${DB_NAME:-ordex_db}"

if ! docker container inspect "$CONTAINER" >/dev/null 2>&1; then
  echo "Error: Docker container '$CONTAINER' was not found." >&2
  exit 1
fi

# Run all changes in a single transaction. Existing rows are preserved.
docker exec -i "$CONTAINER" psql -X -v ON_ERROR_STOP=1 -U "$DB_USER" -d "$DB_NAME" <<'SQL'
BEGIN;

-- Remove the avatar column from the existing database schema.
ALTER TABLE categories DROP COLUMN IF EXISTS avatar;

-- Insert categories only if their titles are not already present.
INSERT INTO categories (title, created_at, updated_at)
SELECT v.title, NOW(), NOW()
FROM (VALUES
  ('Fast Food'),
  ('Italian'),
  ('Moroccan'),
  ('Drinks'),
  ('Desserts')
) AS v(title)
WHERE NOT EXISTS (SELECT 1 FROM categories c WHERE c.title = v.title);

-- Associate each product with its category by title, never by assumed ID.
INSERT INTO products (title, description, image, price, category_id, created_at, updated_at)
SELECT v.title, v.description, v.image, v.price, c.id, NOW(), NOW()
FROM (VALUES
  ('Classic Burger', 'Beef patty, lettuce, tomato and house sauce', '/images/products/classic-burger.jpg', 50.00::numeric, 'Fast Food'),
  ('Chicken Burger', 'Grilled chicken, lettuce and mayonnaise', '/images/products/chicken-burger.jpg', 45.00::numeric, 'Fast Food'),
  ('French Fries', 'Crispy golden fries', '/images/products/fries.jpg', 20.00::numeric, 'Fast Food'),
  ('Margherita Pizza', 'Tomato sauce, mozzarella and basil', '/images/products/margherita.jpg', 60.00::numeric, 'Italian'),
  ('Pepperoni Pizza', 'Tomato sauce, mozzarella and pepperoni', '/images/products/pepperoni.jpg', 70.00::numeric, 'Italian'),
  ('Chicken Tagine', 'Traditional Moroccan chicken tagine', '/images/products/chicken-tagine.jpg', 65.00::numeric, 'Moroccan'),
  ('Couscous', 'Moroccan couscous with vegetables', '/images/products/couscous.jpg', 55.00::numeric, 'Moroccan'),
  ('Harira', 'Traditional Moroccan soup', '/images/products/harira.jpg', 25.00::numeric, 'Moroccan'),
  ('Cola', 'Chilled soft drink', '/images/products/cola.jpg', 15.00::numeric, 'Drinks'),
  ('Chocolate Cake', 'Rich chocolate cake', '/images/products/chocolate-cake.jpg', 35.00::numeric, 'Desserts')
) AS v(title, description, image, price, category_title)
JOIN categories c ON c.title = v.category_title
WHERE NOT EXISTS (SELECT 1 FROM products p WHERE p.title = v.title);

-- The supplement base price is illustrative. The actual per-product price
-- used for orders comes from supplement_product.price.
INSERT INTO supplements (title, price, type, created_at, updated_at)
SELECT v.title, v.price, v.type, NOW(), NOW()
FROM (VALUES
  ('Extra Cheese', 5.00::numeric, 'CHEESE'),
  ('Extra Sauce', 3.00::numeric, 'SAUCE'),
  ('Extra Bacon', 8.00::numeric, 'PROTEIN'),
  ('Extra Chicken', 12.00::numeric, 'PROTEIN'),
  ('Mushrooms', 6.00::numeric, 'TOPPING'),
  ('Cheddar Cheese', 6.00::numeric, 'CHEESE'),
  ('Mozzarella', 7.00::numeric, 'CHEESE'),
  ('Ketchup', 2.00::numeric, 'SAUCE'),
  ('Mayonnaise', 2.00::numeric, 'SAUCE'),
  ('BBQ Sauce', 4.00::numeric, 'SAUCE'),
  ('Harissa', 2.00::numeric, 'SPICE'),
  ('Chili Flakes', 1.00::numeric, 'SPICE'),
  ('Olives', 4.00::numeric, 'TOPPING'),
  ('Onions', 2.00::numeric, 'TOPPING'),
  ('Tomatoes', 2.00::numeric, 'TOPPING'),
  ('French Fries Side', 12.00::numeric, 'SIDE'),
  ('Rice Side', 10.00::numeric, 'SIDE'),
  ('Extra Beef Patty', 18.00::numeric, 'PROTEIN'),
  ('Fried Egg', 5.00::numeric, 'EXTRA'),
  ('Extra Bread', 3.00::numeric, 'SIDE'),
  ('Cola Add-on', 12.00::numeric, 'DRINK'),
  ('Orange Juice Add-on', 15.00::numeric, 'DRINK'),
  ('Ice Cream Scoop', 8.00::numeric, 'DESSERT'),
  ('Chocolate Sauce', 4.00::numeric, 'DESSERT')
) AS v(title, price, type)
WHERE NOT EXISTS (SELECT 1 FROM supplements s WHERE s.title = v.title);

-- A supplement can be free for one product and paid for another.
INSERT INTO supplement_product (product_id, supplement_id, price, status, created_at, updated_at)
SELECT p.id, s.id, v.price, TRUE, NOW(), NOW()
FROM (VALUES
  ('Classic Burger', 'Extra Cheese', 0.00::numeric),
  ('Classic Burger', 'Extra Sauce', 3.00::numeric),
  ('Classic Burger', 'Extra Bacon', 8.00::numeric),
  ('Chicken Burger', 'Extra Cheese', 5.00::numeric),
  ('Chicken Burger', 'Extra Sauce', 0.00::numeric),
  ('Margherita Pizza', 'Extra Cheese', 5.00::numeric),
  ('Margherita Pizza', 'Mushrooms', 6.00::numeric),
  ('Margherita Pizza', 'Extra Bacon', 7.00::numeric),
  ('Pepperoni Pizza', 'Extra Cheese', 5.00::numeric),
  ('Chicken Tagine', 'Extra Chicken', 12.00::numeric),
  ('French Fries', 'Extra Sauce', 0.00::numeric),
  ('Classic Burger', 'Cheddar Cheese', 6.00::numeric),
  ('Classic Burger', 'BBQ Sauce', 4.00::numeric),
  ('Classic Burger', 'Extra Beef Patty', 18.00::numeric),
  ('Classic Burger', 'Fried Egg', 5.00::numeric),
  ('Chicken Burger', 'Mayonnaise', 0.00::numeric),
  ('Chicken Burger', 'French Fries Side', 12.00::numeric),
  ('Margherita Pizza', 'Mozzarella', 7.00::numeric),
  ('Margherita Pizza', 'Olives', 4.00::numeric),
  ('Pepperoni Pizza', 'Chili Flakes', 0.00::numeric),
  ('Pepperoni Pizza', 'Mushrooms', 6.00::numeric),
  ('Chicken Tagine', 'Harissa', 0.00::numeric),
  ('Chicken Tagine', 'Extra Bread', 3.00::numeric),
  ('Couscous', 'Extra Chicken', 12.00::numeric),
  ('Couscous', 'Harissa', 0.00::numeric),
  ('Harira', 'Extra Bread', 3.00::numeric),
  ('French Fries', 'Ketchup', 0.00::numeric),
  ('French Fries', 'Mayonnaise', 2.00::numeric),
  ('Chocolate Cake', 'Ice Cream Scoop', 8.00::numeric),
  ('Chocolate Cake', 'Chocolate Sauce', 4.00::numeric),
  ('Classic Burger', 'Cola Add-on', 12.00::numeric),
  ('Chicken Burger', 'Orange Juice Add-on', 15.00::numeric)
) AS v(product_title, supplement_title, price)
JOIN products p ON p.title = v.product_title
JOIN supplements s ON s.title = v.supplement_title
WHERE NOT EXISTS (
  SELECT 1 FROM supplement_product sp
  WHERE sp.product_id = p.id AND sp.supplement_id = s.id
);

COMMIT;

SELECT 'categories' AS table_name, COUNT(*) AS total_rows FROM categories
UNION ALL SELECT 'products', COUNT(*) FROM products
UNION ALL SELECT 'supplements', COUNT(*) FROM supplements
UNION ALL SELECT 'supplement_product', COUNT(*) FROM supplement_product;
SQL

echo "Seed completed successfully. Existing rows were preserved."
