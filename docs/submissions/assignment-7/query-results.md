# Assignment 7 query results

Run on the CampusStore Supabase project on 2026-12-14. Image links are shortened.

Compact Keyboard was added by hand in the Table Editor. Running `seed.sql` again afterwards kept the count at 17 products.

## 1. All categories and all products

```sql
SELECT id, name, image FROM public.category ORDER BY id;
```

| id | name | image |
|---|---|---|
| 4 | Lecture Supplies | https://images.unsplash.com/photo-1455390582262-044cdead277a |
| 5 | Study Snacks | https://images.unsplash.com/photo-1566478989037-eec170784d0b |
| 6 | Refill & Go | https://images.unsplash.com/photo-1602143407151-7111542de6e8 |
| 7 | Dorm Essentials | https://images.unsplash.com/photo-1505693416388-ac5ce068fe85 |
| 8 | Study Gear | https://images.unsplash.com/photo-1546435770-a3e426bf472b |

```sql
SELECT id, category_id, name, quantity, price FROM public.products ORDER BY id;
```

| id | category_id | name | quantity | price |
|---|---|---|---|---|
| 4 | 4 | Grid Notebook | A5 · 120 pages | 79.00 |
| 5 | 4 | Fine-Tip Study Pen | 1 pen · 0.5 mm | 35.00 |
| 6 | 4 | Diagram Pencil Set | 24 colours | 149.00 |
| 7 | 5 | Library Trail Mix | 80 g pouch | 59.00 |
| 8 | 5 | Study Break Chips | 45 g bag | 30.00 |
| 9 | 5 | Exam Week Dark Chocolate | 100 g pack | 120.00 |
| 10 | 5 | Late Night Cookies | 6 cookies | 85.00 |
| 11 | 6 | Campus Refill Bottle | 750 ml | 349.00 |
| 12 | 6 | Pocket Water Bottle | 400 ml | 229.00 |
| 13 | 6 | Common Room Mug | 1 mug · 300 ml | 199.00 |
| 14 | 7 | Bedside Reading Lamp | 1 lamp | 649.00 |
| 15 | 7 | Dorm Laundry Tote | 1 tote · 30 L | 249.00 |
| 16 | 7 | Over-Door Hooks | Pack of 4 | 129.00 |
| 17 | 8 | Quiet Hours Headphones | 1 pair · over-ear | 1299.00 |
| 18 | 8 | Pocket Calculator | 12-digit display | 399.00 |
| 19 | 8 | Wireless Mouse | 1 mouse | 549.00 |
| 20 | 8 | Compact Keyboard | 78 keys | 899.00 |

## 2. Products in one category

```sql
SELECT name, quantity, price
FROM public.products
WHERE category_id = (SELECT id FROM public.category WHERE name = 'Study Snacks')
ORDER BY id;
```

| name | quantity | price |
|---|---|---|
| Library Trail Mix | 80 g pouch | 59.00 |
| Study Break Chips | 45 g bag | 30.00 |
| Exam Week Dark Chocolate | 100 g pack | 120.00 |
| Late Night Cookies | 6 cookies | 85.00 |

## 3. Case-insensitive partial name search

```sql
SELECT name, price FROM public.products WHERE name ILIKE '%BOTTLE%' ORDER BY id;
```

| name | price |
|---|---|
| Campus Refill Bottle | 349.00 |
| Pocket Water Bottle | 229.00 |

## 4a. Products below ₹100

```sql
SELECT name, price FROM public.products WHERE price < 100 ORDER BY id;
```

| name | price |
|---|---|
| Grid Notebook | 79.00 |
| Fine-Tip Study Pen | 35.00 |
| Library Trail Mix | 59.00 |
| Study Break Chips | 30.00 |
| Late Night Cookies | 85.00 |

## 4b. All products, cheapest first

```sql
SELECT name, price FROM public.products ORDER BY price ASC;
```

| name | price |
|---|---|
| Study Break Chips | 30.00 |
| Fine-Tip Study Pen | 35.00 |
| Library Trail Mix | 59.00 |
| Grid Notebook | 79.00 |
| Late Night Cookies | 85.00 |
| Exam Week Dark Chocolate | 120.00 |
| Over-Door Hooks | 129.00 |
| Diagram Pencil Set | 149.00 |
| Common Room Mug | 199.00 |
| Pocket Water Bottle | 229.00 |
| Dorm Laundry Tote | 249.00 |
| Campus Refill Bottle | 349.00 |
| Pocket Calculator | 399.00 |
| Wireless Mouse | 549.00 |
| Bedside Reading Lamp | 649.00 |
| Compact Keyboard | 899.00 |
| Quiet Hours Headphones | 1299.00 |

## 5. Products with their category names

```sql
SELECT p.name AS product, c.name AS category, p.price
FROM public.products AS p
JOIN public.category AS c ON c.id = p.category_id
ORDER BY c.name, p.name;
```

| product | category | price |
|---|---|---|
| Bedside Reading Lamp | Dorm Essentials | 649.00 |
| Dorm Laundry Tote | Dorm Essentials | 249.00 |
| Over-Door Hooks | Dorm Essentials | 129.00 |
| Diagram Pencil Set | Lecture Supplies | 149.00 |
| Fine-Tip Study Pen | Lecture Supplies | 35.00 |
| Grid Notebook | Lecture Supplies | 79.00 |
| Campus Refill Bottle | Refill & Go | 349.00 |
| Common Room Mug | Refill & Go | 199.00 |
| Pocket Water Bottle | Refill & Go | 229.00 |
| Compact Keyboard | Study Gear | 899.00 |
| Pocket Calculator | Study Gear | 399.00 |
| Quiet Hours Headphones | Study Gear | 1299.00 |
| Wireless Mouse | Study Gear | 549.00 |
| Exam Week Dark Chocolate | Study Snacks | 120.00 |
| Late Night Cookies | Study Snacks | 85.00 |
| Library Trail Mix | Study Snacks | 59.00 |
| Study Break Chips | Study Snacks | 30.00 |

## 6. Product count per category. LEFT JOIN keeps categories with no products.

```sql
SELECT c.name, count(p.id) AS product_count
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;
```

| name | product_count |
|---|---|
| Lecture Supplies | 3 |
| Study Snacks | 4 |
| Refill & Go | 3 |
| Dorm Essentials | 3 |
| Study Gear | 4 |

## Before the image update

| id | name | image |
|---|---|---|
| 5 | Fine-Tip Study Pen | https://images.unsplash.com/photo-1455390582262-044cdead277a |

## 7. Give the pen its own photo instead of the category photo, then verify that row

```sql
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=500&auto=format&fit=crop'
WHERE name = 'Fine-Tip Study Pen'
RETURNING id, name, image;
```

| id | name | image |
|---|---|---|
| 5 | Fine-Tip Study Pen | https://images.unsplash.com/photo-1583485088034-697b5bc54ccd |

```sql
SELECT id, name, image FROM public.products WHERE name = 'Fine-Tip Study Pen';
```

| id | name | image |
|---|---|---|
| 5 | Fine-Tip Study Pen | https://images.unsplash.com/photo-1583485088034-697b5bc54ccd |

A checksum of the other 16 products was the same before and after the update.
