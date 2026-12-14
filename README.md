# CampusStore

CampusStore is an Expo app for browsing campus essentials. Categories and products come from a read-only Supabase catalogue, and an in-memory cart keeps a running total.

## Assignment solutions

| # | What was built | Solution code (tag) | Screenshots | Demo |
|---|---|---|---|---|
| 1 | Home screen: header, search field, scrollable intro | [assignment-1](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-1) | [Home](docs/submissions/assignment-1/home.png) · [Small screen](docs/submissions/assignment-1/small-screen.png) | [Video](docs/submissions/assignment-1/demo.mp4) |
| 2 | Controlled search, typed category grid, card alerts | [assignment-2](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-2) | [Search](docs/submissions/assignment-2/search.png) · [Categories](docs/submissions/assignment-2/categories.png) | [Video](docs/submissions/assignment-2/demo.mp4) |
| 3 | Dynamic category route, back navigation, unknown-ID message | [assignment-3](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-3) | [Category](docs/submissions/assignment-3/category.png) · [Invalid ID](docs/submissions/assignment-3/invalid-category.png) | [Video](docs/submissions/assignment-3/demo.mp4) |
| 4 | Typed product catalog, ProductCard, ADD alert | [assignment-4](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-4) | [Lecture Supplies](docs/submissions/assignment-4/products.png) · [Study Snacks](docs/submissions/assignment-4/snacks.png) | [Video](docs/submissions/assignment-4/demo.mp4) |
| 5 | Two-column FlatList catalog, empty and not-found states | [assignment-5](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-5) | [Catalog](docs/submissions/assignment-5/catalog.png) · [Empty category](docs/submissions/assignment-5/empty-category.png) · [Invalid ID](docs/submissions/assignment-5/invalid-category.png) | [Video](docs/submissions/assignment-5/demo.mp4) |
| 6 | Relational schema, constraints, RLS | [assignment-6](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-6) | [Schema](docs/submissions/assignment-6/schema.png) · [Constraints](docs/submissions/assignment-6/constraints.png) · [Schema evidence](docs/submissions/assignment-6/schema-evidence.md) | [Video](docs/submissions/assignment-6/demo.mp4) |
| 7 | Seeded catalogue and SQL queries | [assignment-7](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-7) | [Products table](docs/submissions/assignment-7/products-table.png) · [Category counts](docs/submissions/assignment-7/category-counts.png) · [Query results](docs/submissions/assignment-7/query-results.md) | [Video](docs/submissions/assignment-7/demo.mp4) |
| 8 | Read-only Data API and Postman tests | [assignment-8](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-8) | [Policies](docs/submissions/assignment-8/policies.png) · [Privileges](docs/submissions/assignment-8/privileges.png) · [Postman tests](docs/submissions/assignment-8/postman-tests.png) · [API evidence](docs/submissions/assignment-8/api-evidence.md) | [Video](docs/submissions/assignment-8/demo.mp4) |
| 9 | Live Home categories from Supabase | [assignment-9](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-9) | [Live Home](docs/submissions/assignment-9/home.png) · [Request error](docs/submissions/assignment-9/error.png) | [Video](docs/submissions/assignment-9/demo.mp4) |
| 10 | Live category products, odd-count grid | [assignment-10](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-10) | [Odd-count grid](docs/submissions/assignment-10/odd-grid.png) · [Empty category](docs/submissions/assignment-10/empty-category.png) | [Video](docs/submissions/assignment-10/demo.mp4) |
| Class 5 | Cart context, floating cart bar, cart screen | [main](src/app/cart.tsx) | [Cart bar](docs/submissions/class-5/cart-bar.png) · [Cart screen](docs/submissions/class-5/cart.png) | [Video](docs/submissions/class-5/demo.mp4) |

Each tag is a snapshot of the code at submission. `main` always has the latest work. Details for each assignment are below.

## Run locally

```sh
npm ci
cp .env.example .env   # then fill in the two values below
npm start
```

| Variable | Value |
|---|---|
| `EXPO_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `EXPO_PUBLIC_SUPABASE_KEY` | The **publishable** key, never the secret or service-role key |

Set up the database first (see [Assignments 6–8](#assignment-6)). Restart with `npx expo start -c` after changing `.env`.

Open the project on a compatible phone or emulator from the Expo CLI, or run `npm run web` for a browser preview.

## Assignment 1

- [Assignment brief](assignments/1.md)
- [Submission tag](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-1)
- [Architecture guide](docs/architecture.html)

Open Home, enter text in the search field, and scroll to the category introduction on a short viewport. Assignment 1 uses an uncontrolled input. Search behavior and category cards come in later milestones.

### Submission media

- [Home screenshot](docs/submissions/assignment-1/home.png)
- [Small-screen screenshot after typing and scrolling](docs/submissions/assignment-1/small-screen.png)
- [32-second demo](docs/submissions/assignment-1/demo.mp4)

The screenshots and demo use Expo web at phone viewport sizes. The Android bundle also exports successfully.

### Checks

```sh
npm run lint
npx tsc --noEmit
npx expo export --platform web
npx expo export --platform android
```

## Assignment 2

Home now previews a trimmed search query and offers a Clear button. Every category remains visible while you type. Four campus categories come from a typed array and share one card component. Tapping a card shows an alert with the selected category.

[Assignment 2 tag](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-2) · [Search preview](docs/submissions/assignment-2/search.png) · [Category grid](docs/submissions/assignment-2/categories.png) · [Demo](docs/submissions/assignment-2/demo.mp4)

## Assignment 3

Each category card opens a shared detail screen. The route ID determines the title and content, and an unknown ID shows a recovery message. Back returns to Home.

[Assignment 3 tag](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-3) · [Category detail](docs/submissions/assignment-3/category.png) · [Invalid category](docs/submissions/assignment-3/invalid-category.png) · [Demo](docs/submissions/assignment-3/demo.mp4)

## Assignment 4

Each detail screen filters a typed catalog by category ID. Eight campus products use one card component with image, pack size, rupee price, and an ADD button. ADD names the product in a cart-coming-soon alert.

[Assignment 4 tag](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-4) · [Lecture Supplies](docs/submissions/assignment-4/products.png) · [Study Snacks](docs/submissions/assignment-4/snacks.png) · [Demo](docs/submissions/assignment-4/demo.mp4)

## Assignment 5

The category screen now renders products in a two-column `FlatList`. A header shows the category name and the item count. A valid category with no products shows a "Nothing on the shelf yet" card. An unknown ID shows a different "Category not found" view. ADD still shows only an alert for that product.

[Assignment 5 tag](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-5) · [Catalog](docs/submissions/assignment-5/catalog.png) · [Empty category](docs/submissions/assignment-5/empty-category.png) · [Invalid category](docs/submissions/assignment-5/invalid-category.png) · [Demo](docs/submissions/assignment-5/demo.mp4)

### Navigation flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)  →  Home · Explore
│     Home: search preview → tap a category card
│        └── router.push('/category/[id]')
└── category/[id]  →  FlatList of that category's products
      ├── ADD  →  alert: "<product> — Cart is coming soon."
      ├── zero products  →  ListEmptyComponent
      ├── unknown id  →  "Category not found"
      └── Back  →  Home
```

### Folder tree

```text
src/
  app/
    _layout.tsx           root Stack
    (tabs)/
      _layout.tsx         tabs
      index.tsx           Home: search + category grid
      explore.tsx
    category/
      [id].tsx            dynamic category screen (FlatList)
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
  utils/
    show-alert.ts         native Alert (show-alert.web.ts for web)
```

### TypeScript models

```ts
type Category = { id: string; name: string; image: string };

type Product = {
  id: string;
  categoryId: string; // matches Category.id
  name: string;
  price: number;      // ₹ added in the UI
  quantity: string;
  image: string;
};
```

### Test scenarios

| Scenario | Expected result |
|---|---|
| Type in Home search, then tap Clear | "Searching for: …" appears, then the field and preview clear |
| Tap each of the 4 categories | The matching title appears, with only that category's products in two columns |
| Tap ADD on a product | An alert names that product and says the cart is coming soon |
| Category with zero products (tested with a temporary empty category) | The header shows "0 items" and the "Nothing on the shelf yet" card appears |
| Open `/category/999` | "Category not found" appears, with no crash |
| Press Back on a category screen | Returns to Home, and the tabs are still there |

## Assignment 6

[Brief for assignments 6–10](assignments/2.md) · [schema.sql](database/schema.sql) · [constraint-checks.sql](database/constraint-checks.sql)

One category has many products, and each product belongs to exactly one category:

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCTS : contains
    CATEGORY {
        bigint id PK
        text name UK
        text image
        timestamptz created_at
    }
    PRODUCTS {
        bigint id PK
        bigint category_id FK
        text name
        text quantity
        numeric price
        text image
        boolean is_available
        timestamptz created_at
    }
```

`products.category_id` must match a real category, and a category that still has products cannot be deleted. Prices cannot be negative. RLS is on for both tables. `constraint-checks.sql` tries each kind of bad row, expects a rejection, and rolls everything back. [Results](docs/submissions/assignment-6/schema-evidence.md).

## Assignment 7

[seed.sql](database/seed.sql) · [queries.sql](database/queries.sql)

The seed adds 5 categories and 17 products. It looks up category IDs by name and skips rows that already exist, so it can be run again. Over-Door Hooks uses a temporary placeholder image. Compact Keyboard was first added by hand in the Table Editor, and the seed skipped it. [All results](docs/submissions/assignment-7/query-results.md).

| Query | Result |
|---|---|
| Products in Study Snacks | 4 |
| Name contains "bottle", any case | Campus Refill Bottle, Pocket Water Bottle |
| Below ₹100 | 5 products, cheapest is Study Break Chips at ₹30 |
| Count per category | Lecture Supplies 3, Study Snacks 4, Refill & Go 3, Dorm Essentials 3, Study Gear 4 |
| Image update | Changes only Fine-Tip Study Pen |

## Assignment 8

[permissions.sql](database/permissions.sql) · [Postman collection](postman/campusstore.postman_collection.json)

Three separate controls protect the catalogue:

- **Table exposure** decides whether the Data API offers a table at all.
- **Grants** decide which operations a role may try. `anon` and `authenticated` have SELECT only.
- **RLS policies** decide which rows an allowed operation sees. Products with `is_available = false` are hidden.

The dashboard labels both tables "API disabled" with custom permissions, and counts 0 of 2 tables as exposed, because the client roles have SELECT only instead of every privilege. Guest reads still work, as the Postman results show.

The publishable key only identifies the project, so it is safe inside the app. The database password and the secret or service-role key bypass these controls and must never ship in a client.

To run the collection, set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in a Postman environment. It reads both tables, tries a no-op price update with the guest key, expects 401 or 403, and checks that the price is unchanged. [Results](docs/submissions/assignment-8/api-evidence.md).

## Assignment 9

Home loads categories from Supabase once per mount and converts numeric IDs to strings for navigation. Loading, request error, missing configuration and empty catalogue each show their own message.

At this tag the category screen still used local products with IDs matched to the database. Study Gear exists only in the database, so opening it there shows "Category not found". Assignment 10 removed them.

## Assignment 10

The category screen requests the category and its products together, filtered by the server. The local arrays are gone.

- Changing the route ID hides the previous category's products until the new ones arrive.
- Loading, request error, "Category not found" and "Nothing on the shelf yet" are separate states.
- An odd number of products gets one blank layout cell, so the last card keeps its width. The item count ignores that cell.
- Photos are hosted by Unsplash and placehold.co. They need a network connection and could change or disappear.

| Scenario | Expected result |
|---|---|
| Open each category | Only its own products and the right count |
| Open `/category/99999` or `/category/abc` | "Category not found" |
| Open a category with no products | "0 items" and "Nothing on the shelf yet" |
| Go offline and open a category | "Could not load this category" |
| Edit a product in Supabase, then reopen its category | The new value appears |

## Class 5: cart

[Brief](in-class-feature-additions/01-cart-functionality.md) · [CartContext](src/context/CartContext.tsx) · [FloatingCartBar](src/components/FloatingCartBar.tsx) · [Cart screen](src/app/cart.tsx)

This replaces the ADD alert from assignments 4–10. `CartContext.tsx` comes from the class repository. The bar, cart screen and quantity controls are CampusStore's own.

**Shared state:** one `CartProvider` in the root layout wraps every screen, so the category and cart screens read the same `cartItems`. Going back does not reset it, and reloading the app does.

**Derived state:** `totalItems` and `totalAmount` are calculated from `cartItems` on each render instead of being stored, so they cannot get out of step with the cart.
