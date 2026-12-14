-- Assignment 8: read-only Data API access for the public client roles.
-- Safe to run again: each policy is replaced, not duplicated.

-- Grants decide which operations a role may attempt.
REVOKE ALL PRIVILEGES ON TABLE public.category, public.products
  FROM PUBLIC, anon, authenticated;
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.category, public.products TO anon, authenticated;

-- RLS policies decide which rows that operation can see.
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can read categories" ON public.category;
CREATE POLICY "Anyone can read categories"
  ON public.category FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Anyone can read available products" ON public.products;
CREATE POLICY "Anyone can read available products"
  ON public.products FOR SELECT TO anon, authenticated
  USING (is_available);

-- Verify: RLS on, one SELECT policy per table, read allowed and writes denied.
SELECT tablename, rowsecurity AS rls_enabled
FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products')
ORDER BY tablename;

SELECT tablename, policyname, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category', 'products')
ORDER BY tablename, policyname;

SELECT role_name, table_name,
  has_table_privilege(role_name, table_name, 'SELECT') AS can_select,
  has_table_privilege(role_name, table_name, 'INSERT') AS can_insert,
  has_table_privilege(role_name, table_name, 'UPDATE') AS can_update,
  has_table_privilege(role_name, table_name, 'DELETE') AS can_delete
FROM (VALUES ('anon'), ('authenticated')) AS r (role_name)
CROSS JOIN (VALUES ('public.category'), ('public.products')) AS t (table_name)
ORDER BY role_name, table_name;
