-- Ordex restaurant supplement seed
-- PostgreSQL. Run with: docker exec -i ordex_postgres psql -v ON_ERROR_STOP=1 -U db_user -d ordex_db < ordex_supplements_seed.sql
-- Assumes supplements(title, price, type, created_at, updated_at),
-- products(id, title), supplement_product(supplement_id, product_id, price, status, created_at, updated_at).
-- Prices in MAD. Existing supplement records and existing product links are preserved.
BEGIN;

CREATE TEMP TABLE seed_supplements (
    title text PRIMARY KEY,
    price numeric(12,2) NOT NULL,
    type text NOT NULL
) ON COMMIT DROP;

INSERT INTO seed_supplements (title, price, type) VALUES
('Ketchup',2,'SAUCE'),('Mayonnaise',2,'SAUCE'),('BBQ Sauce',4,'SAUCE'),
('Hot Sauce',3,'SAUCE'),('Garlic Sauce',3,'SAUCE'),('Cheese Sauce',5,'SAUCE'),
('Mustard',2,'SAUCE'),('Sweet Chili Sauce',4,'SAUCE'),('Harissa',3,'SAUCE'),
('Andalouse Sauce',4,'SAUCE'),('Algerienne Sauce',4,'SAUCE'),('Samurai Sauce',4,'SAUCE'),
('Tartar Sauce',4,'SAUCE'),('Ranch Sauce',5,'SAUCE'),('Pesto Sauce',6,'SAUCE'),
('Tomato Sauce',3,'SAUCE'),('Honey Mustard',5,'SAUCE'),('Teriyaki Sauce',6,'SAUCE'),
('Sriracha Sauce',5,'SAUCE'),('Burger Sauce',5,'SAUCE'),('White Sauce',4,'SAUCE'),
('Chimichurri Sauce',6,'SAUCE'),('Spicy Mayo',5,'SAUCE'),('Buffalo Sauce',5,'SAUCE'),
('French Fries',12,'SIDE'),('Onion Rings',15,'SIDE'),('Side Salad',10,'SIDE'),
('Coleslaw',8,'SIDE'),('Rice',10,'SIDE'),('Mashed Potatoes',12,'SIDE'),
('Chicken Nuggets',18,'SIDE'),('Mozzarella Sticks',20,'SIDE'),('Potato Wedges',14,'SIDE'),
('Sweet Potato Fries',18,'SIDE'),('Garlic Bread',12,'SIDE'),('Grilled Vegetables',15,'SIDE'),
('Steamed Vegetables',12,'SIDE'),('Couscous Side',12,'SIDE'),('Extra Bread',3,'SIDE'),
('Mini Green Salad',9,'SIDE'),('Pickles',4,'SIDE'),('Olives',5,'SIDE'),
('Corn Salad',10,'SIDE'),('Roasted Potatoes',14,'SIDE'),('Mac and Cheese',18,'SIDE'),
('Sauteed Mushrooms',12,'SIDE'),('Extra Cheese',6,'SIDE'),('Cheddar Slice',5,'SIDE'),
('Mozzarella',7,'SIDE'),('Feta Cheese',7,'SIDE'),('Jalapenos',4,'SIDE'),
('Caramelized Onions',5,'SIDE'),('Avocado',10,'SIDE'),('Extra Egg',5,'SIDE'),
('Grilled Chicken',18,'SIDE'),('Beef Patty',22,'SIDE'),('Smoked Turkey',12,'SIDE'),
('Tuna',14,'SIDE'),('Shrimp',22,'SIDE'),('Mushrooms',7,'SIDE');

-- Skip matching existing supplements so this file is safe to rerun.
INSERT INTO supplements (title, price, type, created_at, updated_at)
SELECT ss.title, ss.price, ss.type, NOW(), NOW()
FROM seed_supplements ss
WHERE NOT EXISTS (
  SELECT 1 FROM supplements s WHERE LOWER(s.title) = LOWER(ss.title) AND s.type = ss.type
);

-- Link only compatible supplements to existing menu products.
-- Rules are intentionally conservative: sauce options for savory mains,
-- side options for savory mains; coffee, desserts and smoothies are excluded.
CREATE TEMP TABLE seed_links (product_title text, supplement_title text) ON COMMIT DROP;

INSERT INTO seed_links (product_title, supplement_title) VALUES
('Hot Dog','Ketchup'),('Hot Dog','Mustard'),('Hot Dog','Cheese Sauce'),('Hot Dog','French Fries'),('Hot Dog','Onion Rings'),('Hot Dog','Caramelized Onions'),
('Veggie Burger','Burger Sauce'),('Veggie Burger','Ketchup'),('Veggie Burger','Mayonnaise'),('Veggie Burger','Cheese Sauce'),('Veggie Burger','French Fries'),('Veggie Burger','Onion Rings'),('Veggie Burger','Extra Cheese'),('Veggie Burger','Jalapenos'),('Veggie Burger','Avocado'),
('Chicken Nuggets','Ketchup'),('Chicken Nuggets','BBQ Sauce'),('Chicken Nuggets','Honey Mustard'),('Chicken Nuggets','French Fries'),('Chicken Nuggets','Coleslaw'),
('Pepperoni Pizza','Hot Sauce'),('Pepperoni Pizza','Garlic Sauce'),('Pepperoni Pizza','Ranch Sauce'),('Pepperoni Pizza','Extra Cheese'),('Pepperoni Pizza','Mozzarella'),('Pepperoni Pizza','Jalapenos'),
('Vegetarian Pizza','Tomato Sauce'),('Vegetarian Pizza','Pesto Sauce'),('Vegetarian Pizza','Extra Cheese'),('Vegetarian Pizza','Mushrooms'),('Vegetarian Pizza','Olives'),
('Four Cheese Pizza','Tomato Sauce'),('Four Cheese Pizza','Pesto Sauce'),('Four Cheese Pizza','Jalapenos'),('Four Cheese Pizza','Olives'),
('Seafood Pasta','Garlic Sauce'),('Seafood Pasta','Pesto Sauce'),('Seafood Pasta','Extra Cheese'),('Seafood Pasta','Shrimp'),('Seafood Pasta','Garlic Bread'),
('Gnocchi','Tomato Sauce'),('Gnocchi','Pesto Sauce'),('Gnocchi','Extra Cheese'),('Gnocchi','Mushrooms'),('Gnocchi','Garlic Bread'),
('Fish Tagine','Harissa'),('Fish Tagine','Rice'),('Fish Tagine','Extra Bread'),('Fish Tagine','Olives'),
('Chicken Couscous','Harissa'),('Chicken Couscous','Couscous Side'),('Chicken Couscous','Grilled Vegetables'),('Chicken Couscous','Extra Bread'),
('Vegetable Couscous','Harissa'),('Vegetable Couscous','Couscous Side'),('Vegetable Couscous','Extra Bread'),
('Couscous Royale','Harissa'),('Couscous Royale','Couscous Side'),('Couscous Royale','Extra Bread'),
('Moroccan Meatballs','Harissa'),('Moroccan Meatballs','Tomato Sauce'),('Moroccan Meatballs','Rice'),('Moroccan Meatballs','Extra Bread'),
('Chicken Pastilla','Mini Green Salad'),('Chicken Pastilla','Olives'),
('Seafood Pastilla','Mini Green Salad'),('Seafood Pastilla','Olives');

INSERT INTO supplement_product (supplement_id, product_id, price, status, created_at, updated_at)
SELECT s.id, p.id, s.price, TRUE, NOW(), NOW()
FROM seed_links l
JOIN products p ON LOWER(p.title) = LOWER(l.product_title)
JOIN supplements s ON LOWER(s.title) = LOWER(l.supplement_title)
WHERE NOT EXISTS (
  SELECT 1 FROM supplement_product sp
  WHERE sp.product_id = p.id AND sp.supplement_id = s.id
);

COMMIT;

-- Summary: check newly available supplements and links
SELECT type, COUNT(*) AS supplement_count FROM supplements GROUP BY type ORDER BY type;
SELECT p.title AS product, COUNT(sp.id) AS supplement_options
FROM products p LEFT JOIN supplement_product sp ON sp.product_id = p.id
GROUP BY p.id, p.title ORDER BY p.title;
