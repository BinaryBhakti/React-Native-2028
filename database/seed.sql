-- Assignment 7: CampusStore catalogue, 5 categories and 17 products.
-- Safe to run again: existing rows are skipped, not duplicated or overwritten.

INSERT INTO public.category (name, image)
VALUES
  ('Lecture Supplies', 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=500&auto=format&fit=crop'),
  ('Study Snacks', 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&auto=format&fit=crop'),
  ('Refill & Go', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop'),
  ('Dorm Essentials', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500&auto=format&fit=crop'),
  ('Study Gear', 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&auto=format&fit=crop')
ON CONFLICT (name) DO NOTHING;

-- Category IDs are looked up by name because generated IDs may not be sequential.
INSERT INTO public.products (category_id, name, quantity, price, image)
SELECT c.id, v.name, v.quantity, v.price, v.image
FROM (VALUES
  ('Lecture Supplies', 'Grid Notebook', 'A5 · 120 pages', 79, 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500&auto=format&fit=crop'),
  ('Lecture Supplies', 'Fine-Tip Study Pen', '1 pen · 0.5 mm', 35, 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=500&auto=format&fit=crop'),
  ('Lecture Supplies', 'Diagram Pencil Set', '24 colours', 149, 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=500&auto=format&fit=crop'),
  ('Study Snacks', 'Library Trail Mix', '80 g pouch', 59, 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500&auto=format&fit=crop'),
  ('Study Snacks', 'Study Break Chips', '45 g bag', 30, 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&auto=format&fit=crop'),
  ('Study Snacks', 'Exam Week Dark Chocolate', '100 g pack', 120, 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=500&auto=format&fit=crop'),
  ('Study Snacks', 'Late Night Cookies', '6 cookies', 85, 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500&auto=format&fit=crop'),
  ('Refill & Go', 'Campus Refill Bottle', '750 ml', 349, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop'),
  ('Refill & Go', 'Pocket Water Bottle', '400 ml', 229, 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop'),
  ('Refill & Go', 'Common Room Mug', '1 mug · 300 ml', 199, 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&auto=format&fit=crop'),
  ('Dorm Essentials', 'Bedside Reading Lamp', '1 lamp', 649, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&auto=format&fit=crop'),
  ('Dorm Essentials', 'Dorm Laundry Tote', '1 tote · 30 L', 249, 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop'),
  -- Temporary placeholder image until there is a real photo.
  ('Dorm Essentials', 'Over-Door Hooks', 'Pack of 4', 129, 'https://placehold.co/500x370/png?text=Over-Door+Hooks'),
  ('Study Gear', 'Quiet Hours Headphones', '1 pair · over-ear', 1299, 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&auto=format&fit=crop'),
  ('Study Gear', 'Pocket Calculator', '12-digit display', 399, 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=500&auto=format&fit=crop'),
  ('Study Gear', 'Wireless Mouse', '1 mouse', 549, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&auto=format&fit=crop'),
  ('Study Gear', 'Compact Keyboard', '78 keys', 899, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop')
) AS v (category_name, name, quantity, price, image)
JOIN public.category AS c ON c.name = v.category_name
ON CONFLICT (category_id, name) DO NOTHING;

SELECT
  (SELECT count(*) FROM public.category) AS categories,
  (SELECT count(*) FROM public.products) AS products;
