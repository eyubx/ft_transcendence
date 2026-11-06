-- Adds missing supplements and associates category-appropriate extras with ALL products.
-- Safe to rerun; existing product-supplement prices are preserved.
-- Requires the Ordex JPA tables to exist.
BEGIN;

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


-- Map each product to category-appropriate supplements.
INSERT INTO supplement_product
    (product_id, supplement_id, price, status, created_at, updated_at)
SELECT p.id, s.id, s.price, TRUE, NOW(), NOW()
FROM (VALUES
  ('Fast Food', 'Extra Cheese'),
  ('Fast Food', 'Extra Sauce'),
  ('Fast Food', 'Ketchup'),
  ('Fast Food', 'Mayonnaise'),
  ('Fast Food', 'BBQ Sauce'),
  ('Fast Food', 'French Fries Side'),
  ('Italian', 'Extra Cheese'),
  ('Italian', 'Mozzarella'),
  ('Italian', 'Mushrooms'),
  ('Italian', 'Olives'),
  ('Italian', 'Chili Flakes'),
  ('Moroccan', 'Harissa'),
  ('Moroccan', 'Extra Bread'),
  ('Moroccan', 'Extra Chicken'),
  ('Moroccan', 'Rice Side'),
  ('Drinks', 'Orange Juice Add-on'),
  ('Drinks', 'Ice Cream Scoop'),
  ('Desserts', 'Ice Cream Scoop'),
  ('Desserts', 'Chocolate Sauce')
) AS mapping(category_title, supplement_title)
JOIN categories c ON c.title = mapping.category_title
JOIN products p ON p.category_id = c.id
JOIN supplements s ON s.title = mapping.supplement_title
WHERE NOT EXISTS (
  SELECT 1 FROM supplement_product sp
  WHERE sp.product_id = p.id AND sp.supplement_id = s.id
);

COMMIT;

SELECT 'supplements' AS table_name, COUNT(*) AS total FROM supplements
UNION ALL SELECT 'product_supplement_links', COUNT(*) FROM supplement_product;

SELECT c.title AS category, COUNT(DISTINCT p.id) AS products,
       COUNT(sp.id) AS supplement_links
FROM categories c
LEFT JOIN products p ON p.category_id = c.id
LEFT JOIN supplement_product sp ON sp.product_id = p.id
GROUP BY c.id, c.title
ORDER BY c.title;
