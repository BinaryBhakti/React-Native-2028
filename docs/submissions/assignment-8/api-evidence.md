# Assignment 8 evidence

Run on the CampusStore Supabase project on 2026-12-14. The project URL and key are redacted.

## Privileges

| role_name | table_name | can_select | can_insert | can_update | can_delete |
|---|---|---|---|---|---|
| anon | public.category | True | False | False | False |
| anon | public.products | True | False | False | False |
| authenticated | public.category | True | False | False | False |
| authenticated | public.products | True | False | False | False |

## RLS and policies

| tablename | rls_enabled |
|---|---|
| category | True |
| products | True |

| tablename | policyname | roles | cmd | qual |
|---|---|---|---|---|
| category | Anyone can read categories | {anon,authenticated} | SELECT | true |
| products | Anyone can read available products | {anon,authenticated} | SELECT | is_available |

## Postman collection

Run with Newman, the Postman command-line runner.

```text
newman

CampusStore Data API

→ All categories
  GET {{SUPABASE_URL}}/rest/v1/category?select=id,name,image&order=id [200 OK, 1.75kB, 515ms]
  ✓  returns 200
  ✓  returns rows

→ All products
  GET {{SUPABASE_URL}}/rest/v1/products?select=*&order=id [200 OK, 5.49kB, 118ms]
  ✓  returns 200
  ✓  returns rows
  ✓  only available products are visible

→ Products in one category
  GET {{SUPABASE_URL}}/rest/v1/products?select=id,name,category_id,price&category_id=eq.4&order=id [200 OK, 1.33kB, 51ms]
  ✓  returns 200
  ✓  returns rows
  ✓  all rows match the category

→ Products below ₹100, cheapest first
  GET {{SUPABASE_URL}}/rest/v1/products?select=name,price&price=lt.100&order=price.asc [200 OK, 1.34kB, 62ms]
  ✓  returns 200
  ✓  returns rows
  ✓  prices are below 100 and ascending

→ Guest price update is denied
  PATCH {{SUPABASE_URL}}/rest/v1/products?id=eq.4 [401 Unauthorized, 1.22kB, 69ms]
  ✓  write is denied

→ Product is unchanged
  GET {{SUPABASE_URL}}/rest/v1/products?select=id,price&id=eq.4 [200 OK, 1.06kB, 66ms]
  ✓  returns 200
  ✓  price is unchanged
```

## Denied write response

`PATCH` with the guest key returned HTTP 401:

```json
{
  "code": "42501",
  "details": null,
  "hint": "Grant the required privileges to the current role with: GRANT UPDATE ON public.products TO anon;",
  "message": "permission denied for table products"
}
```

## Hidden product test

| step | guest GET |
|---|---|
| Available | [{"name": "Over-Door Hooks", "price": 129.0}] |
| Set is_available = false | [] |
| Restored | [{"name": "Over-Door Hooks", "price": 129.0}] |
