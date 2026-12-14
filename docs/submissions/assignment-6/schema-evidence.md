# Assignment 6 evidence

Run on the CampusStore Supabase project on 2026-12-14.

`constraint-checks.sql` finished without an error, so every bad row was rejected:

- negative price
- unknown category ID
- missing image
- duplicate category name
- deleting a category that has products

It also confirmed that a new category gets a generated ID. The test rows were rolled back.

## Columns

| table_name | column_name | data_type | is_nullable | is_identity | column_default |
|---|---|---|---|---|---|
| category | id | bigint | NO | YES | None |
| category | name | text | NO | NO | None |
| category | image | text | NO | NO | None |
| category | created_at | timestamp with time zone | NO | NO | now() |
| products | id | bigint | NO | YES | None |
| products | category_id | bigint | NO | NO | None |
| products | name | text | NO | NO | None |
| products | quantity | text | NO | NO | None |
| products | price | numeric | NO | NO | None |
| products | image | text | NO | NO | None |
| products | is_available | boolean | NO | NO | true |
| products | created_at | timestamp with time zone | NO | NO | now() |

## Constraints

| table_name | name | definition |
|---|---|---|
| category | category_name_key | UNIQUE (name) |
| category | category_pkey | PRIMARY KEY (id) |
| products | products_category_id_fkey | FOREIGN KEY (category_id) REFERENCES category(id) ON UPDATE CASCADE ON DELETE RESTRICT |
| products | products_category_id_name_key | UNIQUE (category_id, name) |
| products | products_pkey | PRIMARY KEY (id) |
| products | products_price_check | CHECK ((price >= (0)::numeric)) |

## RLS

| tablename | rls_enabled |
|---|---|
| category | True |
| products | True |
