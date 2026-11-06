-- # Fifty-table development fixture
-- 
-- Run `seed-50-tables.sql` in Adminer against a test database with the current Hibernate-created schema. Paste the entire script into **SQL command**, or use:
-- 
-- ```powershell
-- psql -h localhost -p 5432 -U YOUR_DB_USER -d YOUR_TEST_DATABASE -v ON_ERROR_STOP=1 -f "D:\ft_transcendence\backend\mockup-data\seed-50-tables.sql"
-- ```
-- 
-- This file ADDS rows. It does not truncate, delete, or modify existing rows. An empty database gets exactly 50 restaurant tables named T-01 through T-50. If T-XX tables already exist, the new 50 continue after the highest existing number. Existing tables remain visible too. Run once: a repeated fixture username causes the transaction to fail instead of duplicating accounts. On an interactive SQL error, run `ROLLBACK;` before retrying.
-- 
-- | Entity table | New rows |
-- | --- | ---: |
-- | users | 14 |
-- | refresh_tokens | 14 |
-- | categories | 5 |
-- | ingredient_categories | 5 |
-- | suppliers | 6 |
-- | supplements | 10 |
-- | ingredients | 10 |
-- | ingredient_mouvements | 10 |
-- | products | 20 |
-- | supplement_product | 20 |
-- | ingredient_product | 20 |
-- | cashier_shift | 1 |
-- | restaurant_tables | 50 |
-- | sessions | 50 |
-- | orders | 300 |
-- | order_items | 1,500 |
-- | order_item_supplements | 1,500 |
-- | notifications | 7 |
-- 
-- Each table has one open dining session, six unpaid orders and thirty items. Each order has five distinct products and each item one matching supplement, including free supplements. The six orders have statuses IDLE, PREPARING, PREPARED, SERVED, PREPARED, SERVED, so the live-orders page has all stages and served orders ready for payment testing. Every table is occupied; seven request attention. All fifty sessions have ended_at=NULL. No takeaway orders are added.
-- 
-- Waiter usernames are realistic fictional names such as Youssef Amrani, Sara Mansouri and Imane Chraibi. Names have no SEED or WAITER label. WAITER remains the required value in users.role. Products, categories and supplier names are also plain names.
-- 
-- All new users are disabled with no password. Dummy refresh-token records are expired and revoked; these are not login credentials. Existing login accounts remain intact. The new zero-sales active shift belongs to Amina El Idrissi, not automatically to your existing logged-in cashier. To test payments/reports with your existing user, that cashier needs their own active shift through your normal workflow. Shift reports start empty because none of these orders has been paid.
-- 
-- Prices are explicit historical snapshots in order_items and order_item_supplements. Supplement/product links match each ordered product. Inventory is opening stock only; simulated order consumption is not recorded. Images are NULL. Catalog/recipe data is for screen testing, not a complete restaurant inventory model.
-- 
-- The known obsolete refresh_tokens.token column is handled if present. Other obsolete required columns from older schemas may require a fresh test schema. No application configuration or schema is changed by this script.
-- 
-- SQL inserts do not publish SSE. Refresh/refetch the frontend after executing, then use real cashier actions to exercise SSE. The script checks fixture counts, six orders per table, five distinct items per order, open sessions, and supplement links before committing. Its final SELECTs show IDs and waiter assignments.
-- 
-- Validated on PostgreSQL 17 in a disposable, network-isolated container using schema DDL generated from the current entity sources with Java 21. Checks passed for all 18 table counts, relationships, unpaid/open lifecycle, free and paid supplements, waiter roles and names, and expired dummy tokens. A separate database confirmed that existing account/table rows remain intact, numbering continues after T-99, and the legacy token column works. A repeat run was rejected without changing the committed fixture. The disposable container was removed; the application database was not accessed. Validation SQL and output are retained under `backend/target/fixture50-validation-20261105`.

-- PostgreSQL development fixture: ADDS data; does not delete existing rows.
-- 50 restaurant tables, 50 OPEN sessions, 300 orders, 1,500 items.
-- All displayed names are plain names, without SEED/WAITER prefixes or suffixes.
-- Run once against a test database AFTER Hibernate creates its schema.
-- Existing users/data are preserved. A duplicate fixture user aborts the transaction.
-- Fake users have no password and are disabled; tokens are expired and revoked.
-- SQL bypasses application services: refresh the frontend; no SSE is emitted.
BEGIN;
SET LOCAL search_path TO public;

CREATE TEMP TABLE fixture50_ids (
    entity text NOT NULL,
    id bigint NOT NULL,
    PRIMARY KEY (entity, id)
) ON COMMIT DROP;

DO $fixture$
DECLARE
    ts timestamp := localtimestamp;
    user_names text[] := ARRAY[
        'Amina El Idrissi', 'Omar Berrada', 'Salma Bennani', 'Karim Alami',
        'Youssef Amrani', 'Sara Mansouri', 'Mehdi Lahlou', 'Nadia Fassi',
        'Hamza Tazi', 'Imane Chraibi', 'Rachid El Fadili', 'Lina Bouzid',
        'Adam Benali', 'Hajar Saidi'
    ];
    -- 1 cashier, 1 manager, 2 chefs, 10 waiters. Role is stored separately.
    category_names text[] := ARRAY['Main courses', 'Sandwiches', 'Salads', 'Desserts', 'Drinks'];
    product_names text[] := ARRAY[
        'Chicken tagine', 'Beef tagine', 'Vegetable couscous', 'Grilled chicken',
        'Chicken sandwich', 'Tuna sandwich', 'Cheeseburger', 'Vegetable wrap',
        'Moroccan salad', 'Caesar salad', 'Tomato salad', 'Lentil salad',
        'Chocolate cake', 'Fruit salad', 'Cheesecake', 'Creme caramel',
        'Mint tea', 'Orange juice', 'Espresso', 'Mineral water'
    ];
    product_prices numeric[] := ARRAY[
        65.00,85.00,55.00,70.00,35.00,32.00,45.00,30.00,
        25.00,40.00,22.00,28.00,30.00,25.00,35.00,28.00,15.00,20.00,18.00,10.00
    ];
    supplement_names text[] := ARRAY[
        'Extra cheese', 'Olives', 'Lemon', 'Chili sauce', 'Garlic sauce',
        'Fresh herbs', 'Whipped cream', 'Honey', 'Milk', 'Ice'
    ];
    supplement_prices numeric[] := ARRAY[5.00,3.00,0.00,2.50,2.00,0.00,4.00,3.00,2.00,0.00];
    ingredient_names text[] := ARRAY[
        'Chicken', 'Beef', 'Couscous', 'Bread', 'Tomatoes',
        'Lettuce', 'Cheese', 'Oranges', 'Coffee beans', 'Mint'
    ];
    ingredient_category_names text[] := ARRAY['Meat', 'Grains', 'Vegetables', 'Dairy', 'Fruit and drinks'];
    ingredient_category_index integer[] := ARRAY[1,1,2,2,3,3,4,5,5,5];
    supplier_names text[] := ARRAY[
        'Atlas Fresh', 'Marche Central', 'Ferme Al Amal',
        'Boulangerie Nour', 'Saveurs du Maroc', 'Les Vergers'
    ];
    statuses text[] := ARRAY['IDLE','PREPARING','PREPARED','SERVED','PREPARED','SERVED'];
    users_ids bigint[] := ARRAY[]::bigint[];
    category_ids bigint[] := ARRAY[]::bigint[];
    product_ids bigint[] := ARRAY[]::bigint[];
    supplement_ids bigint[] := ARRAY[]::bigint[];
    ingredient_category_ids bigint[] := ARRAY[]::bigint[];
    supplier_ids bigint[] := ARRAY[]::bigint[];
    ingredient_ids bigint[] := ARRAY[]::bigint[];
    supplement_product_ids bigint[] := ARRAY[]::bigint[];
    new_id bigint;
    table_id_value bigint;
    session_id_value bigint;
    order_id_value bigint;
    item_id_value bigint;
    role_value text;
    table_name_value text;
    email_value text;
    table_number bigint;
    product_index integer;
    supplement_index integer;
    waiter_index integer;
    order_time timestamp;
    session_time timestamp;
    has_legacy_token boolean;
    i integer;
    j integer;
    k integer;
    counts record;
BEGIN
    SELECT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema='public' AND table_name='refresh_tokens' AND column_name='token'
    ) INTO has_legacy_token;

    -- Stop on duplicates instead of modifying accounts or silently adding suffixes.
    IF EXISTS (SELECT 1 FROM users WHERE username = ANY(user_names)) THEN
        RAISE EXCEPTION 'Fixture names already exist. Use a fresh test database or remove the previous fixture explicitly. Existing rows were not changed.';
    END IF;

    FOR i IN 1..array_length(user_names,1) LOOP
        role_value := CASE WHEN i=1 THEN 'CASHIER' WHEN i=2 THEN 'MANAGER'
            WHEN i<=4 THEN 'CHEF' ELSE 'WAITER' END;
        email_value := replace(lower(user_names[i]),' ','.')||'@example.test';
        INSERT INTO users (username,email,password,role,enabled,requires_pin,
            failed_pin_attempts,pin_locked,created_at,updated_at)
        VALUES (user_names[i],email_value,NULL,role_value,false,false,0,false,ts,ts)
        RETURNING id INTO new_id;
        users_ids := array_append(users_ids,new_id);
        INSERT INTO fixture50_ids VALUES ('users',new_id);

        IF has_legacy_token THEN
            EXECUTE 'INSERT INTO public.refresh_tokens
                (user_id,token,token_hash,expires_at,revoked_at,last_accessed_at,created_at,updated_at)
                VALUES ($1,$2,$3,$4,$4,$5,$5,$5) RETURNING id'
            INTO new_id USING users_ids[i], 'expired-fixture-'||users_ids[i],
                md5('expired-a-'||users_ids[i])||md5('expired-b-'||users_ids[i]),
                ts-interval '1 day',ts-interval '2 days';
        ELSE
            INSERT INTO refresh_tokens (user_id,token_hash,expires_at,revoked_at,
                last_accessed_at,created_at,updated_at)
            VALUES (users_ids[i],md5('expired-a-'||users_ids[i])||md5('expired-b-'||users_ids[i]),
                ts-interval '1 day',ts-interval '1 day',ts-interval '2 days',
                ts-interval '2 days',ts-interval '2 days') RETURNING id INTO new_id;
        END IF;
        INSERT INTO fixture50_ids VALUES ('refresh_tokens',new_id);
    END LOOP;

    FOR i IN 1..5 LOOP
        INSERT INTO categories (title,avatar,created_at,updated_at)
        VALUES (category_names[i],NULL,ts,ts) RETURNING id INTO new_id;
        category_ids := array_append(category_ids,new_id);
        INSERT INTO fixture50_ids VALUES ('categories',new_id);

        INSERT INTO ingredient_categories (title,created_at,updated_at)
        VALUES (ingredient_category_names[i],ts,ts) RETURNING id INTO new_id;
        ingredient_category_ids := array_append(ingredient_category_ids,new_id);
        INSERT INTO fixture50_ids VALUES ('ingredient_categories',new_id);
    END LOOP;

    FOR i IN 1..6 LOOP
        INSERT INTO suppliers (name,created_at,updated_at)
        VALUES (supplier_names[i],ts,ts) RETURNING id INTO new_id;
        supplier_ids := array_append(supplier_ids,new_id);
        INSERT INTO fixture50_ids VALUES ('suppliers',new_id);
    END LOOP;

    FOR i IN 1..10 LOOP
        INSERT INTO supplements (title,price,type,created_at,updated_at)
        VALUES (supplement_names[i],supplement_prices[i],'EXTRA',ts,ts) RETURNING id INTO new_id;
        supplement_ids := array_append(supplement_ids,new_id);
        INSERT INTO fixture50_ids VALUES ('supplements',new_id);

        INSERT INTO ingredients (name,category_id,supplier_id,available_quantity,
            minimum_stock,price,unit,expiration_date,active,created_at,updated_at)
        VALUES (ingredient_names[i],ingredient_category_ids[ingredient_category_index[i]],
            supplier_ids[((i-1)%6)+1],100000,5000,0.05,'g',current_date+30,true,ts,ts)
        RETURNING id INTO new_id;
        ingredient_ids := array_append(ingredient_ids,new_id);
        INSERT INTO fixture50_ids VALUES ('ingredients',new_id);

        INSERT INTO ingredient_mouvements (movement_type,quantity_change,price,reason,
            ingredient_id,order_id,created_at)
        VALUES ('PURCHASE',100000,5000,'Opening stock',ingredient_ids[i],NULL,ts)
        RETURNING id INTO new_id;
        INSERT INTO fixture50_ids VALUES ('ingredient_mouvements',new_id);
    END LOOP;

    FOR i IN 1..20 LOOP
        INSERT INTO products (title,description,image,price,category_id,created_at,updated_at)
        VALUES (product_names[i],product_names[i]||' freshly prepared',NULL,product_prices[i],
            category_ids[((i-1)/4)+1],ts,ts) RETURNING id INTO new_id;
        product_ids := array_append(product_ids,new_id);
        INSERT INTO fixture50_ids VALUES ('products',new_id);

        supplement_index := ((i-1)%10)+1;
        INSERT INTO supplement_product (status,supplement_id,product_id,price,created_at,updated_at)
        VALUES (true,supplement_ids[supplement_index],product_ids[i],
            supplement_prices[supplement_index],ts,ts) RETURNING id INTO new_id;
        supplement_product_ids := array_append(supplement_product_ids,new_id);
        INSERT INTO fixture50_ids VALUES ('supplement_product',new_id);

        INSERT INTO ingredient_product (ingredient_id,product_id,required_amount,created_at,updated_at)
        VALUES (ingredient_ids[((i-1)%10)+1],product_ids[i],100,ts,ts) RETURNING id INTO new_id;
        INSERT INTO fixture50_ids VALUES ('ingredient_product',new_id);
    END LOOP;

    -- No paid orders initially, so the new cashier shift starts at zero sales.
    INSERT INTO cashier_shift (cashier_id,un_paid,total_sales,started_at,ended_at,created_at,updated_at)
    VALUES (users_ids[1],0,0,ts-interval '6 hours',NULL,ts-interval '6 hours',ts)
    RETURNING id INTO new_id;
    INSERT INTO fixture50_ids VALUES ('cashier_shift',new_id);

    -- Continue existing T-XX numbering instead of duplicating table names.
    SELECT coalesce(max(substring(name FROM '^T-([0-9]+)$')::bigint),0)
    INTO table_number FROM restaurant_tables WHERE name ~ '^T-[0-9]+$';

    FOR i IN 1..50 LOOP
        table_number := table_number+1;
        table_name_value := 'T-'||CASE WHEN table_number<10 THEN '0' ELSE '' END||table_number;
        session_time := ts-make_interval(mins => 30+((i*7)%120));
        waiter_index := 5+((i-1)%10);

        INSERT INTO restaurant_tables (name,status,need_attention,created_at,updated_at)
        VALUES (table_name_value,true,i%7=0,ts,ts) RETURNING id INTO table_id_value;
        INSERT INTO fixture50_ids VALUES ('restaurant_tables',table_id_value);

        INSERT INTO sessions (started_at,ended_at,waiter_id,table_id,created_at,updated_at)
        VALUES (session_time,NULL,users_ids[waiter_index],table_id_value,session_time,ts)
        RETURNING id INTO session_id_value;
        INSERT INTO fixture50_ids VALUES ('sessions',session_id_value);

        FOR j IN 1..6 LOOP
            order_time := session_time+make_interval(mins => (j-1)*3);
            INSERT INTO orders (status,type,note,session_id,table_id,chef_id,cashier_id,
                cashier_shift_id,rating,reason,paid_at,created_at,updated_at)
            VALUES (statuses[j],'DINE_IN',NULL,session_id_value,table_id_value,
                CASE WHEN statuses[j]='IDLE' THEN NULL ELSE users_ids[3+((i+j)%2)] END,
                NULL,NULL,NULL,NULL,NULL,order_time,ts) RETURNING id INTO order_id_value;
            INSERT INTO fixture50_ids VALUES ('orders',order_id_value);

            FOR k IN 1..5 LOOP
                product_index := ((i+j+k-3)%20)+1;
                supplement_index := ((product_index-1)%10)+1;
                INSERT INTO order_items (order_id,product_id,note,price,created_at,updated_at)
                VALUES (order_id_value,product_ids[product_index],
                    CASE WHEN k=2 THEN 'Less spicy' ELSE NULL END,
                    product_prices[product_index],order_time,ts) RETURNING id INTO item_id_value;
                INSERT INTO fixture50_ids VALUES ('order_items',item_id_value);

                INSERT INTO order_item_supplements (order_item_id,supplement_product_id,price,
                    created_at,updated_at)
                VALUES (item_id_value,supplement_product_ids[product_index],
                    supplement_prices[supplement_index],order_time,ts) RETURNING id INTO new_id;
                INSERT INTO fixture50_ids VALUES ('order_item_supplements',new_id);
            END LOOP;
        END LOOP;

        -- Attention notifications match the seven attention flags on table cards.
        IF i%7=0 THEN
            INSERT INTO notifications (title,type,"read",role,created_at,updated_at)
            VALUES (table_name_value||' is calling a waiter','WAITER_CALL',false,'CASHIER',ts,ts)
            RETURNING id INTO new_id;
            INSERT INTO fixture50_ids VALUES ('notifications',new_id);
        END IF;
    END LOOP;

    -- Validate the full fixture before commit. These checks only inspect new IDs.
    FOR counts IN
        SELECT * FROM (VALUES
            ('users',14),('refresh_tokens',14),('categories',5),('ingredient_categories',5),
            ('suppliers',6),('supplements',10),('ingredients',10),('ingredient_mouvements',10),
            ('products',20),('supplement_product',20),('ingredient_product',20),('cashier_shift',1),
            ('restaurant_tables',50),('sessions',50),('orders',300),('order_items',1500),
            ('order_item_supplements',1500),('notifications',7)
        ) AS expected(entity,quantity)
    LOOP
        IF (SELECT count(*) FROM fixture50_ids f WHERE f.entity=counts.entity)<>counts.quantity THEN
            RAISE EXCEPTION 'Unexpected fixture count for %',counts.entity;
        END IF;
    END LOOP;

    IF EXISTS (
        SELECT t.id FROM restaurant_tables t
        JOIN fixture50_ids f ON f.entity='restaurant_tables' AND f.id=t.id
        LEFT JOIN orders o ON o.table_id=t.id
        GROUP BY t.id HAVING count(o.id)<>6
    ) THEN RAISE EXCEPTION 'Each new table must have exactly six orders'; END IF;

    IF EXISTS (
        SELECT o.id FROM orders o JOIN fixture50_ids f ON f.entity='orders' AND f.id=o.id
        LEFT JOIN order_items oi ON oi.order_id=o.id
        GROUP BY o.id HAVING count(oi.id)<>5 OR count(DISTINCT oi.product_id)<>5
    ) THEN RAISE EXCEPTION 'Each new order must have five distinct products'; END IF;

    IF EXISTS (
        SELECT 1 FROM sessions s JOIN fixture50_ids f ON f.entity='sessions' AND f.id=s.id
        WHERE s.ended_at IS NOT NULL OR s.table_id IS NULL
    ) THEN RAISE EXCEPTION 'All fifty dining sessions must stay open'; END IF;

    IF EXISTS (
        SELECT 1 FROM order_items oi JOIN fixture50_ids f ON f.entity='order_items' AND f.id=oi.id
        JOIN order_item_supplements os ON os.order_item_id=oi.id
        JOIN supplement_product sp ON sp.id=os.supplement_product_id
        WHERE oi.product_id<>sp.product_id OR oi.price<0 OR os.price<0
    ) THEN RAISE EXCEPTION 'Invalid ordered supplement or price'; END IF;

    RAISE NOTICE 'Added 50 occupied tables, 50 open sessions, 300 unpaid orders, 1500 items, 1500 ordered supplements. Existing data preserved.';
END
$fixture$;

-- IDs for frontend/API tests; all queries below refer only to this run.
SELECT entity,count(*) AS inserted_rows FROM fixture50_ids GROUP BY entity ORDER BY entity;

SELECT u.id,u.username,u.role,u.enabled FROM users u
JOIN fixture50_ids f ON f.entity='users' AND f.id=u.id ORDER BY u.id;

SELECT t.id AS table_id,t.name,t.status,t.need_attention,s.id AS session_id,
    u.username AS waiter_name,s.ended_at,count(o.id) AS order_count
FROM restaurant_tables t JOIN fixture50_ids f ON f.entity='restaurant_tables' AND f.id=t.id
JOIN sessions s ON s.table_id=t.id JOIN users u ON u.id=s.waiter_id
JOIN orders o ON o.session_id=s.id GROUP BY t.id,s.id,u.username ORDER BY t.id;

SELECT cs.id AS shift_id,u.id AS cashier_id,u.username,cs.total_sales,cs.ended_at
FROM cashier_shift cs JOIN fixture50_ids f ON f.entity='cashier_shift' AND f.id=cs.id
JOIN users u ON u.id=cs.cashier_id;
COMMIT;
