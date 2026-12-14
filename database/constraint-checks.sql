-- Assignment 6: controlled constraint tests. Any failed check raises an error.
-- Test rows are rolled back, so the catalogue is unchanged afterwards.

BEGIN;

DO $$
DECLARE
  test_category bigint;
BEGIN
  INSERT INTO public.category (name, image)
  VALUES ('Constraint test', 'https://example.com/test.png')
  RETURNING id INTO test_category;
  ASSERT test_category IS NOT NULL, 'category id was not generated';

  INSERT INTO public.products (category_id, name, quantity, price, image)
  VALUES (test_category, 'Test product', '1 unit', 0, 'https://example.com/test.png');

  BEGIN
    INSERT INTO public.products (category_id, name, quantity, price, image)
    VALUES (test_category, 'Negative price', '1 unit', -1, 'https://example.com/test.png');
    ASSERT false, 'a negative price was accepted';
  EXCEPTION WHEN check_violation THEN NULL;
  END;

  BEGIN
    INSERT INTO public.products (category_id, name, quantity, price, image)
    VALUES (-1, 'Orphan', '1 unit', 10, 'https://example.com/test.png');
    ASSERT false, 'an unknown category was accepted';
  EXCEPTION WHEN foreign_key_violation THEN NULL;
  END;

  BEGIN
    INSERT INTO public.category (name, image) VALUES ('No image', NULL);
    ASSERT false, 'a null image was accepted';
  EXCEPTION WHEN not_null_violation THEN NULL;
  END;

  BEGIN
    INSERT INTO public.category (name, image)
    VALUES ('Constraint test', 'https://example.com/test.png');
    ASSERT false, 'a duplicate category name was accepted';
  EXCEPTION WHEN unique_violation THEN NULL;
  END;

  BEGIN
    DELETE FROM public.category WHERE id = test_category;
    ASSERT false, 'a category with products was deleted';
  EXCEPTION WHEN foreign_key_violation OR restrict_violation THEN NULL;
  END;
END $$;

ROLLBACK;

SELECT tablename, rowsecurity AS rls_enabled
FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products')
ORDER BY tablename;
