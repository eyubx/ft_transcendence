# Ordex complete database seed

Run after starting PostgreSQL and your Spring Boot app at least once so Hibernate/JPA creates the tables.

```bash
docker compose up -d db
# ensure your existing database schema/tables are created
bash seed_ordex.sh
```

Expected on a completely empty schema with tables: 5 categories, 100 products, 24 supplements, 32 product–supplement associations. Running again does not add duplicates.

This seed does NOT run CREATE TABLE statements; it uses your existing Spring Boot entity schema. If you get `relation ... does not exist`, start your backend with schema initialization enabled or run your migrations first.

Copy `frontend/public/images/products/` into your project's `frontend/public/images/products/` for the 100 matching JPG demo images. Images are crops from an AI-generated collage.
