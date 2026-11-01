-- DESTRUCTIVE TEST RESET: 19 rows per entity table except 95 items and 95 ordered supplements.
-- Run in a test database AFTER Hibernate creates the schema.
-- Deletes existing users (including admin), tokens, orders, inventory, and all other listed rows.
-- Keeps table structures. Resets identity sequences. Safe to rerun ONLY on disposable test data.
-- Reset and inserts share one transaction: seed failure rolls the reset back.
-- Users disabled/password NULL. Dummy refresh tokens expired and revoked.
-- SQL bypasses services and therefore emits no SSE events.
BEGIN;
SET LOCAL search_path TO public;

-- Explicit list, without CASCADE: unrelated referencing tables cause an error
-- rather than silently losing their data. Stop the backend while resetting.
TRUNCATE TABLE
    order_item_supplements,
    order_items,
    ingredient_mouvements,
    orders,
    sessions,
    cashier_shift,
    refresh_tokens,
    notifications,
    ingredient_product,
    supplement_product,
    ingredients,
    products,
    supplements,
    ingredient_categories,
    suppliers,
    categories,
    restaurant_tables,
    users
RESTART IDENTITY;

DO $seed$
DECLARE
    ts timestamp := localtimestamp;
    users_ids bigint[] := ARRAY[]::bigint[];
    category_ids bigint[] := ARRAY[]::bigint[];
    product_ids bigint[] := ARRAY[]::bigint[];
    ingredient_category_ids bigint[] := ARRAY[]::bigint[];
    supplier_ids bigint[] := ARRAY[]::bigint[];
    supplement_ids bigint[] := ARRAY[]::bigint[];
    ingredient_ids bigint[] := ARRAY[]::bigint[];
    supplement_product_ids bigint[] := ARRAY[]::bigint[];
    table_ids bigint[] := ARRAY[]::bigint[];
    shift_ids bigint[] := ARRAY[]::bigint[];
    session_ids bigint[] := ARRAY[]::bigint[];
    order_ids bigint[] := ARRAY[]::bigint[];
    item_id_value bigint;
    inserted_ids jsonb := '{}'::jsonb;
    new_id bigint;
    table_id_value bigint;
    shift_id_value bigint;
    status_value text;
    role_value text;
    start_time timestamp;
    end_time timestamp;
    shift_start timestamp;
    snapshot_price numeric;
    extra_price numeric;
    has_legacy_token boolean;
    i integer;
    j integer;
    product_index integer;
    expected_count integer;
    table_name_value text;
    recorded_ids bigint[];
    persisted_count bigint;
    entry record;
BEGIN
    -- ddl-auto:update may retain the old required token column after a rename.
    SELECT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema='public' AND table_name='refresh_tokens' AND column_name='token'
    ) INTO has_legacy_token;

    -- User 1 is the cashier, 2 chef, 3 waiter, 4 manager; remaining roles repeat.
    FOR i IN 1..19 LOOP
        role_value := (ARRAY['CASHIER','CHEF','WAITER','MANAGER'])[((i-1)%4)+1];
        INSERT INTO users (username,email,password,role,enabled,requires_pin,failed_pin_attempts,pin_locked,created_at,updated_at)
        VALUES ('seed19_'||lower(role_value)||'_'||i,'seed19_'||i||'@example.com',NULL,role_value,false,false,0,false,ts,ts) RETURNING id INTO new_id;
        users_ids := array_append(users_ids,new_id);
        inserted_ids := jsonb_set(inserted_ids, ARRAY['users'], coalesce(inserted_ids->'users','[]'::jsonb) || to_jsonb(new_id));
    END LOOP;

    FOR i IN 1..19 LOOP
        IF has_legacy_token THEN
            -- Dynamic SQL avoids referencing a nonexistent column on clean schemas.
            EXECUTE 'INSERT INTO public.refresh_tokens
                (user_id,token,token_hash,expires_at,revoked_at,last_accessed_at,created_at,updated_at)
                VALUES ($1,$2,$3,$4,$4,$5,$5,$6) RETURNING id'
            INTO new_id USING users_ids[i],
                'seed19-revoked-not-a-real-token-'||users_ids[i],
                md5('seed19-revoked-'||users_ids[i])||md5('seed19-expired-'||users_ids[i]),
                ts-interval '1 day',ts-interval '2 days',ts;
        ELSE
            INSERT INTO refresh_tokens (user_id,token_hash,expires_at,revoked_at,last_accessed_at,created_at,updated_at)
            VALUES (users_ids[i],md5('seed19-revoked-'||users_ids[i])||md5('seed19-expired-'||users_ids[i]),ts-interval '1 day',ts-interval '1 day',ts-interval '2 days',ts-interval '2 days',ts) RETURNING id INTO new_id;
        END IF;
        inserted_ids := jsonb_set(inserted_ids, ARRAY['refresh_tokens'], coalesce(inserted_ids->'refresh_tokens','[]'::jsonb) || to_jsonb(new_id));
        INSERT INTO categories (title,avatar,created_at,updated_at)
        VALUES ('Seed19 category '||i,NULL,ts,ts) RETURNING id INTO new_id;
        category_ids := array_append(category_ids,new_id);
        inserted_ids := jsonb_set(inserted_ids, ARRAY['categories'], coalesce(inserted_ids->'categories','[]'::jsonb) || to_jsonb(new_id));
        INSERT INTO products (title,description,image,price,category_id,created_at,updated_at)
        VALUES ((ARRAY['Tagine','Orange juice','Salad','Sandwich','Soup','Pizza','Tea'])[((i-1)%7)+1]||' '||i,'Seed19 product',NULL,20+i,category_ids[i],ts,ts) RETURNING id INTO new_id;
        product_ids := array_append(product_ids,new_id);
        inserted_ids := jsonb_set(inserted_ids, ARRAY['products'], coalesce(inserted_ids->'products','[]'::jsonb) || to_jsonb(new_id));
        INSERT INTO supplements (title,price,type,created_at,updated_at)
        VALUES ('Seed19 extra '||i,CASE WHEN i%3=0 THEN 0 ELSE 5+i END,'EXTRA',ts,ts) RETURNING id INTO new_id;
        supplement_ids := array_append(supplement_ids,new_id);
        inserted_ids := jsonb_set(inserted_ids, ARRAY['supplements'], coalesce(inserted_ids->'supplements','[]'::jsonb) || to_jsonb(new_id));
        INSERT INTO supplement_product (status,supplement_id,product_id,price,created_at,updated_at)
        VALUES (true,supplement_ids[i],product_ids[i],CASE WHEN i%3=0 THEN 0 ELSE 5+i END,ts,ts) RETURNING id INTO new_id;
        supplement_product_ids := array_append(supplement_product_ids,new_id);
        inserted_ids := jsonb_set(inserted_ids, ARRAY['supplement_product'], coalesce(inserted_ids->'supplement_product','[]'::jsonb) || to_jsonb(new_id));
        INSERT INTO ingredient_categories (title,created_at,updated_at)
        VALUES ('Seed19 ingredient category '||i,ts,ts) RETURNING id INTO new_id;
        ingredient_category_ids := array_append(ingredient_category_ids,new_id);
        inserted_ids := jsonb_set(inserted_ids, ARRAY['ingredient_categories'], coalesce(inserted_ids->'ingredient_categories','[]'::jsonb) || to_jsonb(new_id));
        INSERT INTO suppliers (name,created_at,updated_at)
        VALUES ('Seed19 supplier '||i,ts,ts) RETURNING id INTO new_id;
        supplier_ids := array_append(supplier_ids,new_id);
        inserted_ids := jsonb_set(inserted_ids, ARRAY['suppliers'], coalesce(inserted_ids->'suppliers','[]'::jsonb) || to_jsonb(new_id));
        INSERT INTO ingredients (name,category_id,supplier_id,available_quantity,minimum_stock,price,unit,expiration_date,active,created_at,updated_at)
        VALUES ('Seed19 ingredient '||i,ingredient_category_ids[i],supplier_ids[i],1000,100,0.10,'g',current_date+14,true,ts,ts) RETURNING id INTO new_id;
        ingredient_ids := array_append(ingredient_ids,new_id);
        inserted_ids := jsonb_set(inserted_ids, ARRAY['ingredients'], coalesce(inserted_ids->'ingredients','[]'::jsonb) || to_jsonb(new_id));
        INSERT INTO ingredient_product (ingredient_id,product_id,required_amount,created_at,updated_at)
        VALUES (ingredient_ids[i],product_ids[i],50,ts,ts) RETURNING id INTO new_id;
        inserted_ids := jsonb_set(inserted_ids, ARRAY['ingredient_product'], coalesce(inserted_ids->'ingredient_product','[]'::jsonb) || to_jsonb(new_id));
        INSERT INTO ingredient_mouvements (movement_type,quantity_change,price,reason,ingredient_id,order_id,created_at)
        VALUES ('PURCHASE',1000,100,'Seed19 initial balance',ingredient_ids[i],NULL,ts) RETURNING id INTO new_id;
        inserted_ids := jsonb_set(inserted_ids, ARRAY['ingredient_mouvements'], coalesce(inserted_ids->'ingredient_mouvements','[]'::jsonb) || to_jsonb(new_id));
        INSERT INTO restaurant_tables (name,status,need_attention,created_at,updated_at)
        VALUES ('SEED19-T-'||lpad(i::text,2,'0'),i<=8,i IN (2,5),ts,ts) RETURNING id INTO new_id;
        table_ids := array_append(table_ids,new_id);
        inserted_ids := jsonb_set(inserted_ids, ARRAY['restaurant_tables'], coalesce(inserted_ids->'restaurant_tables','[]'::jsonb) || to_jsonb(new_id));
        shift_start := CASE WHEN i=19 THEN ts-interval '6 hours' ELSE ts-make_interval(days=>20-i) END;
        INSERT INTO cashier_shift (cashier_id,un_paid,total_sales,started_at,ended_at,created_at,updated_at)
        VALUES (users_ids[1],0,0,shift_start,CASE WHEN i=19 THEN NULL ELSE shift_start+interval '8 hours' END,shift_start,ts) RETURNING id INTO new_id;
        shift_ids := array_append(shift_ids,new_id);
        inserted_ids := jsonb_set(inserted_ids, ARRAY['cashier_shift'], coalesce(inserted_ids->'cashier_shift','[]'::jsonb) || to_jsonb(new_id));
    END LOOP;

    -- 8 live dine-in sessions, 4 live takeaway sessions, 7 closed sessions.
    -- One order per session, with five distinct products and five ordered supplements.
    FOR i IN 1..19 LOOP
        table_id_value := CASE WHEN i<=8 OR i BETWEEN 13 AND 16 THEN table_ids[i] ELSE NULL END;
        status_value := CASE
            WHEN i<=12 THEN (ARRAY['IDLE','PREPARING','PREPARED','SERVED'])[((i-1)%4)+1]
            WHEN i<=18 THEN 'PAID' ELSE 'FAILED' END;
        start_time := CASE WHEN i BETWEEN 15 AND 18 THEN ts-make_interval(days=>20-i)+interval '1 hour'
            ELSE ts-interval '2 hours' END;
        end_time := CASE WHEN i<=12 THEN NULL ELSE start_time+interval '1 hour' END;
        shift_id_value := CASE WHEN i IN (13,14) THEN shift_ids[19]
            WHEN i BETWEEN 15 AND 18 THEN shift_ids[i] ELSE NULL END;
        INSERT INTO sessions (started_at,ended_at,waiter_id,table_id,created_at,updated_at)
        VALUES (start_time,end_time,users_ids[3],table_id_value,start_time,coalesce(end_time,ts)) RETURNING id INTO new_id;
        session_ids := array_append(session_ids,new_id);
        inserted_ids := jsonb_set(inserted_ids, ARRAY['sessions'], coalesce(inserted_ids->'sessions','[]'::jsonb) || to_jsonb(new_id));
        INSERT INTO orders (status,type,note,session_id,table_id,chef_id,cashier_id,cashier_shift_id,rating,reason,paid_at,created_at,updated_at)
        VALUES (status_value,CASE WHEN table_id_value IS NULL THEN 'TAKEAWAY' ELSE 'DINE_IN' END,'Seed19 order '||i,session_ids[i],table_id_value,users_ids[2],CASE WHEN status_value='PAID' THEN users_ids[1] ELSE NULL END,shift_id_value,NULL,CASE WHEN status_value='FAILED' THEN 'Customer cancelled' ELSE NULL END,CASE WHEN status_value='PAID' THEN end_time ELSE NULL END,start_time+interval '1 minute',coalesce(end_time,ts)) RETURNING id INTO new_id;
        order_ids := array_append(order_ids,new_id);
        inserted_ids := jsonb_set(inserted_ids, ARRAY['orders'], coalesce(inserted_ids->'orders','[]'::jsonb) || to_jsonb(new_id));
        FOR j IN 1..5 LOOP
            product_index := ((i+j-2)%19)+1;
            snapshot_price := 10+product_index;
            extra_price := CASE WHEN product_index%3=0 THEN 0 ELSE product_index END;
            INSERT INTO order_items (order_id,product_id,note,price,created_at,updated_at)
            VALUES (order_ids[i],product_ids[product_index],CASE WHEN j%2=0 THEN 'Less spicy' ELSE NULL END,
                snapshot_price,start_time+interval '1 minute',ts) RETURNING id INTO item_id_value;
            inserted_ids := jsonb_set(inserted_ids, ARRAY['order_items'],
                coalesce(inserted_ids->'order_items','[]'::jsonb) || to_jsonb(item_id_value));
            INSERT INTO order_item_supplements (order_item_id,supplement_product_id,price,created_at,updated_at)
            VALUES (item_id_value,supplement_product_ids[product_index],extra_price,
                start_time+interval '1 minute',ts) RETURNING id INTO new_id;
            inserted_ids := jsonb_set(inserted_ids, ARRAY['order_item_supplements'],
                coalesce(inserted_ids->'order_item_supplements','[]'::jsonb) || to_jsonb(new_id));
        END LOOP;
        INSERT INTO notifications (title,type,"read",role,created_at,updated_at)
        VALUES (CASE WHEN i=1 THEN 'SEED19-T-02 is calling a waiter' WHEN i=2 THEN 'SEED19-T-05 is calling a waiter' ELSE 'Seed19 order notification '||i END,CASE WHEN i<=2 THEN 'WAITER_CALL' ELSE 'NEW_ORDER' END,false,CASE WHEN i<=12 THEN 'CASHIER' ELSE 'CHEF' END,CASE WHEN i=12 THEN ts-interval '1 day' ELSE ts END,ts) RETURNING id INTO new_id;
        inserted_ids := jsonb_set(inserted_ids, ARRAY['notifications'], coalesce(inserted_ids->'notifications','[]'::jsonb) || to_jsonb(new_id));
    END LOOP;

    -- Reconcile each shift using historical item and supplement prices (no tax).
    UPDATE cashier_shift cs SET total_sales=(
        SELECT coalesce(sum(oi.price+coalesce((SELECT sum(os.price)
            FROM order_item_supplements os WHERE os.order_item_id=oi.id),0)),0)
        FROM orders o JOIN order_items oi ON oi.order_id=o.id
        WHERE o.cashier_shift_id=cs.id AND o.status='PAID'
    ) WHERE cs.id=ANY(shift_ids);

    -- Verify actual persisted seed counts before commit. Abort atomically on mismatch.
    FOR entry IN SELECT key,value FROM jsonb_each(inserted_ids) LOOP
        SELECT array_agg(value::bigint) INTO recorded_ids FROM jsonb_array_elements_text(entry.value);
        table_name_value := entry.key;
        expected_count := CASE WHEN table_name_value IN ('order_items','order_item_supplements') THEN 95 ELSE 19 END;
        EXECUTE format('SELECT count(*) FROM %I WHERE id=ANY($1)',table_name_value)
            INTO persisted_count USING recorded_ids;
        IF persisted_count<>expected_count THEN
            RAISE EXCEPTION '% has % seed rows instead of %',table_name_value,persisted_count,expected_count;
        END IF;
        EXECUTE format('SELECT count(*) FROM %I',table_name_value) INTO persisted_count;
        IF persisted_count<>expected_count THEN
            RAISE EXCEPTION '% has % total rows instead of %',table_name_value,persisted_count,expected_count;
        END IF;
        RAISE NOTICE '%: % new rows',table_name_value,persisted_count;
    END LOOP;
    IF (SELECT count(*) FROM jsonb_object_keys(inserted_ids))<>18 THEN
        RAISE EXCEPTION 'Expected to seed exactly 18 entity tables';
    END IF;
    IF EXISTS (
        SELECT o.id FROM orders o LEFT JOIN order_items oi ON oi.order_id=o.id
        GROUP BY o.id HAVING count(oi.id)<>5 OR count(DISTINCT oi.product_id)<>5
    ) THEN
        RAISE EXCEPTION 'Each order must have exactly five items with distinct products';
    END IF;
    IF (SELECT total_sales FROM cashier_shift WHERE id=shift_ids[19])<>362 THEN
        RAISE EXCEPTION 'Current shift expected total is 362 MAD; all inserts cancelled';
    END IF;
    RAISE NOTICE '494 rows inserted: 19 in 16 tables, 95 items and 95 ordered supplements. Fake cashier %, active shift %, total 362 MAD.',users_ids[1],shift_ids[19];
END
$seed$;

-- Generated IDs for manual API testing.
SELECT id,username,role,enabled FROM users WHERE username LIKE 'seed19\_%' ESCAPE '\' ORDER BY id;
SELECT id,name,status,need_attention FROM restaurant_tables WHERE name LIKE 'SEED19-T-%' ORDER BY id;
SELECT s.id AS session_id,t.name AS table_name,s.ended_at,o.id AS order_id,o.status
FROM sessions s JOIN users u ON u.id=s.waiter_id
LEFT JOIN restaurant_tables t ON t.id=s.table_id
JOIN orders o ON o.session_id=s.id
WHERE u.username='seed19_waiter_3' ORDER BY s.id;
SELECT cs.id AS shift_id,cs.total_sales,cs.started_at,cs.ended_at
FROM cashier_shift cs JOIN users u ON u.id=cs.cashier_id
WHERE u.username='seed19_cashier_1' ORDER BY cs.id;
COMMIT;
