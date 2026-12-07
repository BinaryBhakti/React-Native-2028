# CampusStore

CampusStore is an Expo app for browsing campus essentials. Assignment 1 adds the Home screen with a campus header, a search field, and a scrollable introduction to categories.

## Assignment solutions

| # | What was built | Solution code (tag) | Screenshots | Demo |
|---|---|---|---|---|
| 1 | Home screen: header, search field, scrollable intro | [assignment-1](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-1) | [Home](docs/submissions/assignment-1/home.png) · [Small screen](docs/submissions/assignment-1/small-screen.png) | [Video](docs/submissions/assignment-1/demo.mp4) |
| 2 | Controlled search, typed category grid, card alerts | [assignment-2](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-2) | [Search](docs/submissions/assignment-2/search.png) · [Categories](docs/submissions/assignment-2/categories.png) | [Video](docs/submissions/assignment-2/demo.mp4) |
| 3 | Dynamic category route, back navigation, unknown-ID message | [assignment-3](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-3) | [Category](docs/submissions/assignment-3/category.png) · [Invalid ID](docs/submissions/assignment-3/invalid-category.png) | [Video](docs/submissions/assignment-3/demo.mp4) |
| 4 | Typed product catalog, ProductCard, ADD alert | [assignment-4](https://github.com/BinaryBhakti/React-Native-2028/tree/assignment-4) | [Lecture Supplies](docs/submissions/assignment-4/products.png) · [Study Snacks](docs/submissions/assignment-4/snacks.png) | [Video](docs/submissions/assignment-4/demo.mp4) |

Each tag is a snapshot of the code at submission. `main` always has the latest work. Details for each assignment are below.

## Run locally

```sh
npm ci
npm start
```

Open the project on a compatible phone or emulator from the Expo CLI, or run `npm run web` for a browser preview. Home requires no environment variables.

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
