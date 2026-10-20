-- Ordex complete development seed. Requires JPA tables to exist.
-- Safe to run again: does not delete records, skips existing matching names.
BEGIN;


INSERT INTO categories (title, created_at, updated_at)
SELECT v.title, NOW(), NOW()
FROM (VALUES ('Fast Food'), ('Italian'), ('Moroccan'), ('Drinks'), ('Desserts')) v(title)
WHERE NOT EXISTS (SELECT 1 FROM categories c WHERE c.title = v.title);

INSERT INTO products (title, description, image, price, category_id, created_at, updated_at)
SELECT v.title, v.description, v.image, v.price, c.id, NOW(), NOW()
FROM (VALUES
  ('Classic Burger', 'Beef patty, lettuce, tomato and house sauce', '/images/products/classic-burger.jpg', 50.00::numeric, 'Fast Food'),
  ('Chicken Burger', 'Grilled chicken, lettuce and mayonnaise', '/images/products/chicken-burger.jpg', 45.00::numeric, 'Fast Food'),
  ('Double Cheeseburger', 'Two juicy beef patties with cheddar cheese and burger sauce', '/images/products/double-cheeseburger.jpg', 75.00::numeric, 'Fast Food'),
  ('BBQ Burger', 'Grilled beef burger with smoky BBQ sauce and onions', '/images/products/bbq-burger.jpg', 65.00::numeric, 'Fast Food'),
  ('Fish Burger', 'Crispy fish fillet with lettuce and tartar sauce', '/images/products/fish-burger.jpg', 52.00::numeric, 'Fast Food'),
  ('Veggie Burger', 'Vegetable patty with lettuce, tomato and herb dressing', '/images/products/veggie-burger.jpg', 48.00::numeric, 'Fast Food'),
  ('Hot Dog', 'Grilled sausage in a soft bun with mustard and ketchup', '/images/products/hot-dog.jpg', 30.00::numeric, 'Fast Food'),
  ('Chicken Wrap', 'Seasoned chicken with vegetables wrapped in tortilla', '/images/products/chicken-wrap.jpg', 45.00::numeric, 'Fast Food'),
  ('Beef Wrap', 'Tender beef strips with peppers and garlic sauce', '/images/products/beef-wrap.jpg', 52.00::numeric, 'Fast Food'),
  ('Chicken Nuggets', 'Crispy chicken nuggets served with dipping sauce', '/images/products/chicken-nuggets.jpg', 35.00::numeric, 'Fast Food'),
  ('French Fries', 'Crispy golden fries', '/images/products/fries.jpg', 20.00::numeric, 'Fast Food'),
  ('Onion Rings', 'Golden battered onion rings with dipping sauce', '/images/products/onion-rings.jpg', 25.00::numeric, 'Fast Food'),
  ('Mozzarella Sticks', 'Breaded mozzarella sticks served hot and crispy', '/images/products/mozzarella-sticks.jpg', 35.00::numeric, 'Fast Food'),
  ('Chicken Strips', 'Breaded chicken tenders served with a dip', '/images/products/chicken-strips.jpg', 42.00::numeric, 'Fast Food'),
  ('Loaded Fries', 'French fries topped with cheddar and house sauce', '/images/products/loaded-fries.jpg', 44.00::numeric, 'Fast Food'),
  ('Club Sandwich', 'Toasted sandwich with chicken, lettuce, tomato and egg', '/images/products/club-sandwich.jpg', 48.00::numeric, 'Fast Food'),
  ('Panini', 'Grilled panini filled with chicken and melted cheese', '/images/products/panini.jpg', 42.00::numeric, 'Fast Food'),
  ('Tacos', 'Stuffed tacos with spiced meat, vegetables and sauce', '/images/products/tacos.jpg', 49.00::numeric, 'Fast Food'),
  ('Quesadilla', 'Toasted tortilla stuffed with cheese and seasoned chicken', '/images/products/quesadilla.jpg', 46.00::numeric, 'Fast Food'),
  ('Shawarma', 'Seasoned chicken shawarma wrapped with garlic sauce', '/images/products/shawarma.jpg', 45.00::numeric, 'Fast Food'),
  ('Margherita Pizza', 'Tomato sauce, mozzarella and basil', '/images/products/margherita.jpg', 60.00::numeric, 'Italian'),
  ('Pepperoni Pizza', 'Tomato sauce, mozzarella and pepperoni', '/images/products/pepperoni.jpg', 70.00::numeric, 'Italian'),
  ('Four Cheese Pizza', 'Mozzarella, parmesan, blue cheese and ricotta', '/images/products/four-cheese-pizza.jpg', 78.00::numeric, 'Italian'),
  ('Napoletana Pizza', 'Thin crust pizza with tomatoes, mozzarella and oregano', '/images/products/napoletana-pizza.jpg', 65.00::numeric, 'Italian'),
  ('Diavola Pizza', 'Spicy salami pizza with mozzarella and tomato sauce', '/images/products/diavola-pizza.jpg', 76.00::numeric, 'Italian'),
  ('Vegetarian Pizza', 'Pizza topped with seasonal vegetables and mozzarella', '/images/products/vegetarian-pizza.jpg', 68.00::numeric, 'Italian'),
  ('Prosciutto Pizza', 'Pizza topped with prosciutto and mozzarella', '/images/products/prosciutto-pizza.jpg', 82.00::numeric, 'Italian'),
  ('Calzone', 'Folded pizza with cheese, tomato and savory filling', '/images/products/calzone.jpg', 66.00::numeric, 'Italian'),
  ('Lasagna', 'Oven-baked layers of pasta, meat sauce and bechamel', '/images/products/lasagna.jpg', 70.00::numeric, 'Italian'),
  ('Spaghetti Bolognese', 'Spaghetti in slow-cooked beef and tomato sauce', '/images/products/spaghetti-bolognese.jpg', 64.00::numeric, 'Italian'),
  ('Spaghetti Carbonara', 'Spaghetti with creamy egg sauce, cheese and smoked meat', '/images/products/spaghetti-carbonara.jpg', 68.00::numeric, 'Italian'),
  ('Fettuccine Alfredo', 'Fettuccine tossed in parmesan cream sauce', '/images/products/fettuccine-alfredo.jpg', 69.00::numeric, 'Italian'),
  ('Penne Arrabbiata', 'Penne pasta with spicy tomato and garlic sauce', '/images/products/penne-arrabbiata.jpg', 57.00::numeric, 'Italian'),
  ('Pesto Pasta', 'Pasta tossed with basil pesto and parmesan', '/images/products/pesto-pasta.jpg', 63.00::numeric, 'Italian'),
  ('Seafood Pasta', 'Pasta with mixed seafood in a rich tomato sauce', '/images/products/seafood-pasta.jpg', 90.00::numeric, 'Italian'),
  ('Gnocchi', 'Potato gnocchi with tomato sauce and parmesan', '/images/products/gnocchi.jpg', 62.00::numeric, 'Italian'),
  ('Ravioli', 'Filled pasta pillows served with a light sauce', '/images/products/ravioli.jpg', 74.00::numeric, 'Italian'),
  ('Cannelloni', 'Baked pasta tubes stuffed with ricotta and spinach', '/images/products/cannelloni.jpg', 71.00::numeric, 'Italian'),
  ('Caprese Salad', 'Fresh mozzarella, tomatoes, basil and olive oil', '/images/products/caprese-salad.jpg', 47.00::numeric, 'Italian'),
  ('Minestrone Soup', 'Italian vegetable soup with beans and pasta', '/images/products/minestrone-soup.jpg', 40.00::numeric, 'Italian'),
  ('Chicken Tagine', 'Traditional Moroccan chicken tagine', '/images/products/chicken-tagine.jpg', 65.00::numeric, 'Moroccan'),
  ('Beef Tagine', 'Slow-cooked beef tagine with aromatic spices', '/images/products/beef-tagine.jpg', 78.00::numeric, 'Moroccan'),
  ('Lamb Tagine', 'Tender lamb tagine with vegetables and spices', '/images/products/lamb-tagine.jpg', 85.00::numeric, 'Moroccan'),
  ('Fish Tagine', 'Fish cooked in chermoula sauce with vegetables', '/images/products/fish-tagine.jpg', 80.00::numeric, 'Moroccan'),
  ('Couscous', 'Moroccan couscous with vegetables', '/images/products/couscous.jpg', 55.00::numeric, 'Moroccan'),
  ('Couscous Royale', 'Couscous with assorted meats and vegetables', '/images/products/couscous-royale.jpg', 85.00::numeric, 'Moroccan'),
  ('Vegetable Couscous', 'Steamed couscous with seasonal vegetables', '/images/products/vegetable-couscous.jpg', 50.00::numeric, 'Moroccan'),
  ('Chicken Couscous', 'Traditional couscous served with chicken and vegetables', '/images/products/chicken-couscous.jpg', 67.00::numeric, 'Moroccan'),
  ('Harira', 'Traditional Moroccan soup', '/images/products/harira.jpg', 25.00::numeric, 'Moroccan'),
  ('Chicken Pastilla', 'Sweet and savory chicken pastilla in crisp pastry', '/images/products/chicken-pastilla.jpg', 65.00::numeric, 'Moroccan'),
  ('Seafood Pastilla', 'Crispy Moroccan pie filled with seafood and noodles', '/images/products/seafood-pastilla.jpg', 85.00::numeric, 'Moroccan'),
  ('Zaalouk', 'Smoky eggplant and tomato salad with Moroccan spices', '/images/products/zaalouk.jpg', 28.00::numeric, 'Moroccan'),
  ('Taktouka', 'Cooked bell pepper and tomato Moroccan salad', '/images/products/taktouka.jpg', 26.00::numeric, 'Moroccan'),
  ('Moroccan Salad', 'Fresh tomato, cucumber and onion salad', '/images/products/moroccan-salad.jpg', 30.00::numeric, 'Moroccan'),
  ('Bissara', 'Warm fava bean puree with cumin and olive oil', '/images/products/bissara.jpg', 22.00::numeric, 'Moroccan'),
  ('Msemen', 'Flaky Moroccan griddled flatbread', '/images/products/msemen.jpg', 12.00::numeric, 'Moroccan'),
  ('Baghrir', 'Moroccan semolina pancakes with honey', '/images/products/baghrir.jpg', 15.00::numeric, 'Moroccan'),
  ('Khobz', 'Traditional round Moroccan bread', '/images/products/khobz.jpg', 8.00::numeric, 'Moroccan'),
  ('Moroccan Meatballs', 'Kefta meatballs in spiced tomato sauce', '/images/products/moroccan-meatballs.jpg', 60.00::numeric, 'Moroccan'),
  ('Rfissa', 'Shredded msemen with chicken, lentils and aromatic broth', '/images/products/rfissa.jpg', 75.00::numeric, 'Moroccan'),
  ('Cola', 'Chilled soft drink', '/images/products/cola.jpg', 15.00::numeric, 'Drinks'),
  ('Sprite', 'Cold lemon-lime sparkling soft drink', '/images/products/sprite.jpg', 15.00::numeric, 'Drinks'),
  ('Fanta', 'Chilled orange-flavored soft drink', '/images/products/fanta.jpg', 15.00::numeric, 'Drinks'),
  ('Iced Tea', 'Refreshing black tea served over ice', '/images/products/iced-tea.jpg', 20.00::numeric, 'Drinks'),
  ('Mineral Water', 'Bottle of refreshing still mineral water', '/images/products/mineral-water.jpg', 10.00::numeric, 'Drinks'),
  ('Orange Juice', 'Freshly squeezed orange juice', '/images/products/orange-juice.jpg', 25.00::numeric, 'Drinks'),
  ('Lemonade', 'Fresh lemon drink served chilled', '/images/products/lemonade.jpg', 23.00::numeric, 'Drinks'),
  ('Mint Tea', 'Traditional Moroccan green tea with fresh mint', '/images/products/mint-tea.jpg', 18.00::numeric, 'Drinks'),
  ('Moroccan Tea', 'Moroccan tea sweetened to taste', '/images/products/moroccan-tea.jpg', 18.00::numeric, 'Drinks'),
  ('Coffee', 'Freshly brewed hot coffee', '/images/products/coffee.jpg', 18.00::numeric, 'Drinks'),
  ('Espresso', 'Single shot of rich espresso', '/images/products/espresso.jpg', 16.00::numeric, 'Drinks'),
  ('Cappuccino', 'Espresso with steamed milk and milk foam', '/images/products/cappuccino.jpg', 25.00::numeric, 'Drinks'),
  ('Latte', 'Espresso with silky steamed milk', '/images/products/latte.jpg', 27.00::numeric, 'Drinks'),
  ('Hot Chocolate', 'Warm chocolate drink topped with foam', '/images/products/hot-chocolate.jpg', 28.00::numeric, 'Drinks'),
  ('Strawberry Smoothie', 'Blended strawberries with milk or yogurt', '/images/products/strawberry-smoothie.jpg', 35.00::numeric, 'Drinks'),
  ('Mango Smoothie', 'Blended mango fruit smoothie', '/images/products/mango-smoothie.jpg', 35.00::numeric, 'Drinks'),
  ('Banana Smoothie', 'Smooth banana and milk blend', '/images/products/banana-smoothie.jpg', 30.00::numeric, 'Drinks'),
  ('Milkshake', 'Creamy milkshake topped with whipped cream', '/images/products/milkshake.jpg', 35.00::numeric, 'Drinks'),
  ('Fresh Orange Juice', 'Fresh orange juice prepared to order', '/images/products/fresh-orange-juice.jpg', 28.00::numeric, 'Drinks'),
  ('Fruit Cocktail', 'Mixed fruit drink with a colorful fresh garnish', '/images/products/fruit-cocktail.jpg', 38.00::numeric, 'Drinks'),
  ('Chocolate Cake', 'Rich chocolate cake', '/images/products/chocolate-cake.jpg', 35.00::numeric, 'Desserts'),
  ('Cheesecake', 'Creamy baked cheesecake with fruit topping', '/images/products/cheesecake.jpg', 38.00::numeric, 'Desserts'),
  ('Tiramisu', 'Coffee-soaked sponge layered with mascarpone cream', '/images/products/tiramisu.jpg', 42.00::numeric, 'Desserts'),
  ('Creme Brulee', 'Vanilla custard with caramelized sugar crust', '/images/products/creme-brulee.jpg', 38.00::numeric, 'Desserts'),
  ('Panna Cotta', 'Silky cream pudding with fruit sauce', '/images/products/panna-cotta.jpg', 36.00::numeric, 'Desserts'),
  ('Brownie', 'Fudgy chocolate brownie square', '/images/products/brownie.jpg', 28.00::numeric, 'Desserts'),
  ('Vanilla Ice Cream', 'Scoop of classic vanilla ice cream', '/images/products/vanilla-ice-cream.jpg', 22.00::numeric, 'Desserts'),
  ('Chocolate Ice Cream', 'Scoop of chocolate ice cream', '/images/products/chocolate-ice-cream.jpg', 22.00::numeric, 'Desserts'),
  ('Strawberry Ice Cream', 'Scoop of strawberry ice cream', '/images/products/strawberry-ice-cream.jpg', 22.00::numeric, 'Desserts'),
  ('Fruit Salad', 'Fresh seasonal fruit salad', '/images/products/fruit-salad.jpg', 28.00::numeric, 'Desserts'),
  ('Baklava', 'Crisp pastry layered with nuts and sweet syrup', '/images/products/baklava.jpg', 30.00::numeric, 'Desserts'),
  ('Basbousa', 'Sweet semolina cake soaked in fragrant syrup', '/images/products/basbousa.jpg', 25.00::numeric, 'Desserts'),
  ('Makroud', 'Date-filled semolina pastry glazed with honey', '/images/products/makroud.jpg', 25.00::numeric, 'Desserts'),
  ('Chebakia', 'Moroccan sesame pastry coated in honey', '/images/products/chebakia.jpg', 24.00::numeric, 'Desserts'),
  ('Eclair', 'Choux pastry filled with cream and chocolate glaze', '/images/products/eclair.jpg', 30.00::numeric, 'Desserts'),
  ('Macaron', 'Assorted colorful almond sandwich cookies', '/images/products/macaron.jpg', 32.00::numeric, 'Desserts'),
  ('Muffin', 'Soft freshly baked muffin', '/images/products/muffin.jpg', 20.00::numeric, 'Desserts'),
  ('Donut', 'Glazed ring donut with sprinkles', '/images/products/donut.jpg', 18.00::numeric, 'Desserts'),
  ('Carrot Cake', 'Spiced carrot cake with cream-cheese frosting', '/images/products/carrot-cake.jpg', 34.00::numeric, 'Desserts'),
  ('Apple Pie', 'Flaky apple pie with cinnamon filling', '/images/products/apple-pie.jpg', 32.00::numeric, 'Desserts')
) AS v(title, description, image, price, category_title)
JOIN categories c ON c.title = v.category_title
WHERE NOT EXISTS (SELECT 1 FROM products p WHERE p.title = v.title AND p.category_id = c.id);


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

SELECT c.title, COUNT(p.id) AS products
FROM categories c LEFT JOIN products p ON p.category_id = c.id
WHERE c.title IN ('Fast Food','Italian','Moroccan','Drinks','Desserts')
GROUP BY c.id, c.title ORDER BY c.title;
SELECT 'supplements' AS table_name, COUNT(*) FROM supplements
UNION ALL SELECT 'supplement_product', COUNT(*) FROM supplement_product;
