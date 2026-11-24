-- Ordex PostgreSQL seed for cashier, kitchen, and inventory testing.
-- Run this entire file in Adminer > SQL command, or import the file.
-- Every run adds a fresh dataset. Existing users and stock are preserved.
-- Defaults: 10 tables (6 occupied, 4 available, 3 needing attention),
-- 60 orders (30 DINE_IN + 30 TAKEAWAY), 5 items/order, quantities 1..3.
-- Each type has 6 IDLE, 6 PREPARING, 6 PREPARED, 6 SERVED and 6 PAID orders.
-- Catalog: 5 products, 9 stocked ingredients, and 3 selectable supplements.
-- PAID orders are dated today, use 10% VAT, and have closed sessions.
-- After seeding, refresh the UI. Use an IDLE order listed at the end to test
-- Kitchen Accept and SSE through the application.

BEGIN;

CREATE TEMP TABLE cashier_fixture_result (
    run_label text,
    cashier_user_id bigint,
    tables_added integer,
    occupied_tables integer,
    available_tables integer,
    attention_tables integer,
    orders_added integer,
    dine_in_orders integer,
    takeaway_orders integer,
    paid_orders integer,
    order_items_added integer,
    products_added integer,
    ingredients_added integer,
    supplements_added integer
) ON COMMIT DROP;

DO $cashier_fixture$
DECLARE
    -- Optional: set this to the USER ID used to log in to the cashier UI.
    -- NULL automatically chooses the first enabled CASHIER or MANAGER login.
    -- This is a users.id, not a staff_accounts.id.
    cashier_user_id bigint := NULL;

    table_count integer := 10;
    occupied_count integer := 6;
    attention_count integer := 3;
    orders_per_type integer := 30;
    items_per_order integer := 5;

    run_label text := 'cashier-test-' || to_char(clock_timestamp(), 'YYYYMMDD-HH24MISS-US');
    fixture_now timestamp := localtimestamp;
    session_started_at timestamp;
    order_created_at timestamp;
    cashier_staff_id bigint;
    waiter_staff_id bigint;
    category_id bigint;
    ingredient_category_id bigint;
    supplier_id bigint;
    ingredient_ids jsonb := '{}'::jsonb;
    ingredient_row record;
    supplement_ids bigint[] := ARRAY[]::bigint[];
    inserted_id bigint;
    table_ids bigint[] := ARRAY[]::bigint[];
    active_session_ids bigint[] := ARRAY[]::bigint[];
    product_ids bigint[] := ARRAY[]::bigint[];
    supplement_product_ids bigint[] := ARRAY[]::bigint[];
    product_titles text[] := ARRAY[
        'Chicken tagine', 'Vegetable couscous', 'Moroccan salad',
        'Grilled sandwich', 'Lentil soup'
    ];
    product_prices numeric[] := ARRAY[65.00, 45.00, 25.00, 35.00, 20.00];
    supplement_titles text[] := ARRAY['Extra olive oil', 'Extra bread', 'Harissa'];
    supplement_types text[] := ARRAY['SAUCE', 'SIDE', 'SAUCE'];
    supplement_prices numeric[] := ARRAY[3.50, 5.00, 2.00];
    -- One enabled option per product, in the same order as product_titles.
    product_supplements integer[] := ARRAY[3, 1, 1, 2, 2];
    statuses text[] := ARRAY['IDLE', 'PREPARING', 'PREPARED', 'SERVED', 'PAID'];
    order_status text;
    order_type text;
    order_id bigint;
    order_item_id bigint;
    order_session_id bigint;
    order_table_id bigint;
    order_subtotal numeric;
    unit_supplement_price numeric;
    item_quantity integer;
    product_index integer;
    supplement_index integer;
    table_index integer;
    type_index integer;
    order_index integer;
    item_index integer;
    paid_count integer := 0;
BEGIN
    IF table_count < 1 OR occupied_count < 1 OR occupied_count > table_count
       OR attention_count < 0 OR attention_count > occupied_count
       OR orders_per_type < 1 OR items_per_order < 1 THEN
        RAISE EXCEPTION 'Invalid fixture counts: attention <= occupied <= tables; order/item counts must be positive';
    END IF;
    -- Every occupied table must receive at least one unpaid order.
    IF orders_per_type < occupied_count
       OR EXISTS (
           SELECT 1
           FROM generate_series(1, occupied_count) AS t(table_number)
           WHERE NOT EXISTS (
               SELECT 1
               FROM generate_series(1, orders_per_type) AS o(order_number)
               WHERE ((o.order_number - 1) % occupied_count) + 1 = t.table_number
                 AND ((o.order_number - 1) % 5) <> 4
           )
       ) THEN
        RAISE EXCEPTION 'These counts leave an occupied table without an unpaid order; use the defaults or increase orders_per_type';
    END IF;

    IF cashier_user_id IS NULL THEN
        SELECT u.id, sa.id INTO cashier_user_id, cashier_staff_id
        FROM public.users u
        JOIN public.staff_accounts sa ON sa.id = u.staff_account_id
        WHERE sa.enabled = true AND sa.role IN ('CASHIER', 'MANAGER')
        ORDER BY CASE WHEN sa.role = 'CASHIER' THEN 0 ELSE 1 END, u.id
        LIMIT 1;
    ELSE
        SELECT sa.id INTO cashier_staff_id
        FROM public.users u
        JOIN public.staff_accounts sa ON sa.id = u.staff_account_id
        WHERE u.id = cashier_user_id
          AND sa.enabled = true AND sa.role IN ('CASHIER', 'MANAGER');
    END IF;

    IF cashier_staff_id IS NULL THEN
        RAISE EXCEPTION 'No enabled CASHIER/MANAGER login found. Create one in the app, or set cashier_user_id to an existing eligible users.id at the top of this file';
    END IF;

    SELECT sa.id INTO waiter_staff_id
    FROM public.staff_accounts sa
    JOIN public.user_profiles profile ON profile.staff_account_id = sa.id
    WHERE sa.enabled = true AND sa.role = 'WAITER'
      AND profile.first_name IS NOT NULL AND profile.last_name IS NOT NULL
    ORDER BY sa.id
    LIMIT 1;

    -- A waiter profile is required by cashier table bills. If none exists,
    -- create a fixture StaffAccount/profile only; no login/user is created.
    IF waiter_staff_id IS NULL THEN
        INSERT INTO public.staff_accounts(enabled, role, created_at, updated_at)
        VALUES (true, 'WAITER', fixture_now, fixture_now)
        RETURNING id INTO waiter_staff_id;

        INSERT INTO public.user_profiles(first_name, last_name, staff_account_id, created_at, updated_at)
        VALUES ('Youssef', 'Benali', waiter_staff_id, fixture_now, fixture_now);
    END IF;

    INSERT INTO public.categories(title, created_at, updated_at)
    VALUES ('Cashier test menu ' || run_label, fixture_now, fixture_now)
    RETURNING id INTO category_id;

    INSERT INTO public.ingredient_categories(title, created_at, updated_at)
    VALUES ('Test pantry ' || run_label, fixture_now, fixture_now)
    RETURNING id INTO ingredient_category_id;

    INSERT INTO public.suppliers(name, created_at, updated_at)
    VALUES ('Test Atlas Market ' || run_label, fixture_now, fixture_now)
    RETURNING id INTO supplier_id;

    FOR ingredient_row IN
        SELECT * FROM (VALUES
            ('chicken', 'Chicken', 'kg', 200.000, 5.000, 48.00),
            ('couscous', 'Couscous', 'kg', 160.000, 5.000, 18.00),
            ('tomato', 'Tomato', 'kg', 150.000, 5.000, 9.00),
            ('carrot', 'Carrot', 'kg', 100.000, 5.000, 8.00),
            ('lettuce', 'Lettuce', 'kg', 80.000, 4.000, 14.00),
            ('oil', 'Olive oil', 'L', 50.000, 2.000, 60.00),
            ('bread', 'Flatbread', 'pcs', 600.000, 20.000, 3.00),
            ('cheese', 'Cheese', 'kg', 60.000, 2.000, 65.00),
            ('lentils', 'Lentils', 'kg', 100.000, 4.000, 22.00)
        ) AS recipe_stock(code, ingredient_name, unit, stock, minimum, unit_cost)
    LOOP
        INSERT INTO public.ingredients(name, category_id, supplier_id, unit,
                                       available_quantity, minimum_stock, price, expiration_date,
                                       active, created_at, updated_at)
        VALUES (ingredient_row.ingredient_name || ' [' || run_label || ']',
                ingredient_category_id, supplier_id, ingredient_row.unit,
                ingredient_row.stock, ingredient_row.minimum, ingredient_row.unit_cost,
                fixture_now::date + 30, true, fixture_now, fixture_now)
        RETURNING id INTO inserted_id;

        ingredient_ids := ingredient_ids || jsonb_build_object(ingredient_row.code, inserted_id);

        INSERT INTO public.ingredient_mouvements(movement_type, quantity_change, price,
                                                reason, ingredient_id, created_at)
        VALUES ('PURCHASE', ingredient_row.stock, ingredient_row.unit_cost,
                'Initial test stock ' || run_label, inserted_id, fixture_now);
    END LOOP;

    FOR supplement_index IN 1..array_length(supplement_titles, 1) LOOP
        INSERT INTO public.supplements(title, price, type, created_at, updated_at)
        VALUES (supplement_titles[supplement_index], supplement_prices[supplement_index],
                supplement_types[supplement_index], fixture_now, fixture_now)
        RETURNING id INTO inserted_id;
        supplement_ids := array_append(supplement_ids, inserted_id);
    END LOOP;

    FOR product_index IN 1..array_length(product_titles, 1) LOOP
        INSERT INTO public.products(title, description, price, category_id, created_at, updated_at)
        VALUES (product_titles[product_index], run_label,
                product_prices[product_index], category_id, fixture_now, fixture_now)
        RETURNING id INTO inserted_id;
        product_ids := array_append(product_ids, inserted_id);

        supplement_index := product_supplements[product_index];
        INSERT INTO public.supplement_product(supplement_id, product_id, price, status, created_at, updated_at)
        VALUES (supplement_ids[supplement_index], inserted_id, supplement_prices[supplement_index],
                true, fixture_now, fixture_now)
        RETURNING id INTO inserted_id;
        supplement_product_ids := array_append(supplement_product_ids, inserted_id);
    END LOOP;

    -- Recipe amount for one portion, in each ingredient's own stock unit.
    INSERT INTO public.ingredient_product(ingredient_id, product_id, required_amount, created_at, updated_at)
    SELECT (ingredient_ids ->> recipe.ingredient_code)::bigint,
           product_ids[recipe.product_number], recipe.amount, fixture_now, fixture_now
    FROM (VALUES
        (1, 'chicken', 0.250), (1, 'tomato', 0.100), (1, 'oil', 0.020),
        (2, 'couscous', 0.150), (2, 'carrot', 0.100), (2, 'oil', 0.015),
        (3, 'tomato', 0.120), (3, 'lettuce', 0.080), (3, 'oil', 0.015),
        (4, 'bread', 1.000), (4, 'cheese', 0.060), (4, 'lettuce', 0.030),
        (5, 'lentils', 0.110), (5, 'carrot', 0.070), (5, 'oil', 0.010)
    ) AS recipe(product_number, ingredient_code, amount);

    session_started_at := fixture_now - interval '90 minutes';
    FOR table_index IN 1..table_count LOOP
        INSERT INTO public.restaurant_tables(name, status, need_attention, created_at, updated_at)
        VALUES ('T-' || lpad(table_index::text, 2, '0') || ' [' || run_label || ']',
                table_index <= occupied_count,
                table_index <= attention_count,
                fixture_now, fixture_now)
        RETURNING id INTO inserted_id;
        table_ids := array_append(table_ids, inserted_id);

        IF table_index <= occupied_count THEN
            INSERT INTO public.sessions(waiter_staff_account_id, table_id, started_at, ended_at, created_at, updated_at)
            VALUES (waiter_staff_id, inserted_id, session_started_at, NULL, session_started_at, fixture_now)
            RETURNING id INTO inserted_id;
            active_session_ids := array_append(active_session_ids, inserted_id);
        END IF;
    END LOOP;

    FOR type_index IN 1..2 LOOP
        order_type := CASE WHEN type_index = 1 THEN 'DINE_IN' ELSE 'TAKEAWAY' END;

        FOR order_index IN 1..orders_per_type LOOP
            order_status := statuses[((order_index - 1) % array_length(statuses, 1)) + 1];
            table_index := ((order_index - 1) % occupied_count) + 1;
            order_table_id := CASE WHEN order_type = 'DINE_IN' THEN table_ids[table_index] ELSE NULL END;

            -- Today's paid orders populate today's cashier report. Active
            -- orders follow their open session's start time.
            order_created_at := CASE WHEN order_status = 'PAID'
                THEN fixture_now - interval '5 seconds'
                ELSE session_started_at + interval '1 minute' * (1 + ((order_index - 1) % 60))
            END;

            IF order_type = 'DINE_IN' AND order_status <> 'PAID' THEN
                order_session_id := active_session_ids[table_index];
            ELSE
                -- Every takeaway order gets its own session. Paid dine-in
                -- orders belong to separate historical, closed sessions.
                INSERT INTO public.sessions(waiter_staff_account_id, table_id, started_at, ended_at, created_at, updated_at)
                VALUES (waiter_staff_id, order_table_id, order_created_at - interval '1 minute',
                        CASE WHEN order_status = 'PAID' THEN fixture_now ELSE NULL END,
                        order_created_at - interval '1 minute', fixture_now)
                RETURNING id INTO order_session_id;
            END IF;

            INSERT INTO public.orders(status, type, note, session_id, table_id,
                                      cashier_account_id, paid_at, paid_amount, created_at, updated_at)
            VALUES (order_status, order_type, run_label, order_session_id, order_table_id,
                    CASE WHEN order_status = 'PAID' THEN cashier_staff_id ELSE NULL END,
                    CASE WHEN order_status = 'PAID' THEN fixture_now ELSE NULL END,
                    NULL, order_created_at, fixture_now)
            RETURNING id INTO order_id;

            order_subtotal := 0;
            FOR item_index IN 1..items_per_order LOOP
                product_index := ((order_index + item_index - 2) % array_length(product_ids, 1)) + 1;
                item_quantity := 1 + ((order_index + item_index) % 3);

                -- Snapshot UNIT prices; quantity is applied once in totals.
                INSERT INTO public.order_items(order_id, product_id, price, quantity, created_at, updated_at)
                VALUES (order_id, product_ids[product_index], product_prices[product_index],
                        item_quantity, order_created_at, fixture_now)
                RETURNING id INTO order_item_id;

                order_subtotal := order_subtotal + product_prices[product_index] * item_quantity;

                IF item_index <= 2 THEN
                    unit_supplement_price := supplement_prices[product_supplements[product_index]];
                    INSERT INTO public.order_item_supplements(order_item_id, supplement_product_id, price, created_at, updated_at)
                    VALUES (order_item_id, supplement_product_ids[product_index], unit_supplement_price,
                            order_created_at, fixture_now);

                    order_subtotal := order_subtotal + unit_supplement_price * item_quantity;
                END IF;
            END LOOP;

            IF order_status = 'PAID' THEN
                -- Matches PaymentAmounts.total(): subtotal + rounded 10% VAT.
                UPDATE public.orders
                SET paid_amount = order_subtotal + round(order_subtotal * 0.10, 2)
                WHERE id = order_id;
                paid_count := paid_count + 1;
            END IF;
        END LOOP;
    END LOOP;

    INSERT INTO cashier_fixture_result
    VALUES (run_label, cashier_user_id, table_count, occupied_count,
            table_count - occupied_count, attention_count, orders_per_type * 2,
            orders_per_type, orders_per_type, paid_count, orders_per_type * 2 * items_per_order,
            cardinality(product_ids), (SELECT count(*) FROM jsonb_object_keys(ingredient_ids)),
            cardinality(supplement_ids));

    RAISE NOTICE 'Created fixture %, cashier USER ID %, tables %, orders %, paid %',
        run_label, cashier_user_id, table_count, orders_per_type * 2, paid_count;
END;
$cashier_fixture$;

SELECT * FROM cashier_fixture_result;

SELECT o.type, o.status, count(*) AS orders,
       sum(o.paid_amount) AS paid_sales_including_tax
FROM public.orders o
WHERE o.note = (SELECT run_label FROM cashier_fixture_result)
GROUP BY o.type, o.status
ORDER BY o.type, o.status;

-- Use a newly created IDLE order to test Kitchen Accept. It should
-- move from New Orders to Preparing on the cashier screen.
SELECT o.id AS order_id, o.type, o.status, t.name AS table_name
FROM public.orders o
LEFT JOIN public.restaurant_tables t ON t.id = o.table_id
WHERE o.note = (SELECT run_label FROM cashier_fixture_result)
  AND o.status = 'IDLE'
ORDER BY o.type, o.id;

COMMIT;
