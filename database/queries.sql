-- Assignment 7: everyday stock-listing questions.

-- 1. All categories and all products
SELECT id, name, image FROM public.category ORDER BY id;
SELECT id, category_id, name, quantity, price FROM public.products ORDER BY id;

-- 2. Products in one category
SELECT name, quantity, price
FROM public.products
WHERE category_id = (SELECT id FROM public.category WHERE name = 'Study Snacks')
ORDER BY id;

-- 3. Case-insensitive partial name search
SELECT name, price FROM public.products WHERE name ILIKE '%BOTTLE%' ORDER BY id;

-- 4a. Products below ₹100
SELECT name, price FROM public.products WHERE price < 100 ORDER BY id;

-- 4b. All products, cheapest first
SELECT name, price FROM public.products ORDER BY price ASC;

-- 5. Products with their category names
SELECT p.name AS product, c.name AS category, p.price
FROM public.products AS p
JOIN public.category AS c ON c.id = p.category_id
ORDER BY c.name, p.name;

-- 6. Product count per category. LEFT JOIN keeps categories with no products.
SELECT c.name, count(p.id) AS product_count
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;

-- 7. Give the pen its own photo instead of the category photo, then verify that row
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=500&auto=format&fit=crop'
WHERE name = 'Fine-Tip Study Pen'
RETURNING id, name, image;

SELECT id, name, image FROM public.products WHERE name = 'Fine-Tip Study Pen';
