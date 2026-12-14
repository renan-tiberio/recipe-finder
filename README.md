# Recipe Finder

CPAN 144 – Advanced Front-End Programming · Group Project, Phase 1

Recipe Finder helps people decide what to cook. Search recipes by name or browse them by
category, open a recipe to see its ingredients and step-by-step instructions, and save
the ones you like to a favourites list that stays in your browser.

Recipes and photos come from [TheMealDB](https://www.themealdb.com), a free API that
needs no account or key.

## Team

| Member | Role |
| --- | --- |
| Renan Tiberio Olovics | API integration, data handling and routing |
| Italo Carvalho | Styling, UI/UX and state management |

## Pages

| Route | What it shows | Interactive component |
| --- | --- | --- |
| `/` | Search bar, category filter and a grid of recipe cards | Search, category chips, Save buttons |
| `/recipe/[id]` | Photo, tags, ingredients with measurements, numbered instructions, YouTube link | Ingredient checklist ("3 of 9 ready"), Save button |
| `/favorites` | Every recipe you saved | Save/remove buttons, Clear all |

Unknown recipe ids show a "Recipe not found" page.

## Phase 1 requirements

- **Project setup and structure** – Next.js (App Router) with TypeScript. Pages live in
  `app/`, components in `components/` (one folder per component), shared state in
  `context/`, helpers in `utils/`, the API layer in `lib/` and static assets in
  `public/assets/`.
- **Components** – `Navbar`, `NavLinks`, `Footer`, `SearchBar`, `CategoryFilter`,
  `RecipeBrowser`, `RecipeResults`, `RecipeGrid`, `RecipeCard`, `RecipeDetails`,
  `IngredientChecklist`, `FavoriteButton`, `FavoritesList`.
- **State and props** – `RecipeBrowser` lifts the search query and the selected
  category: it passes `onSearch` down to `SearchBar`, `selected` and `onSelect` down to
  `CategoryFilter`, and the loaded recipes down to `RecipeResults` → `RecipeGrid` →
  `RecipeCard`. `IngredientChecklist` keeps its ticked ingredients in `useState`,
  `FavoritesList` keeps the "Remove all?" confirmation in `useState`, and `Navbar`
  keeps the mobile menu open/closed state.
- **Shared state** – `context/FavoritesContext.tsx` holds the saved recipes in
  `useState` and shares them with every page through the `useFavorites` hook. Every
  change is also written to `localStorage` (helpers in `utils/localStorage.ts`), so the
  list survives a refresh, and the Navbar badge counts it.
- **Routing** – three routes linked by `next/link` from the Navbar, the cards and the
  "Back to recipes" link; `/recipe/[id]` is a dynamic route.
- **Styling and responsiveness** – Tailwind CSS with one colour scheme (orange accent
  on stone greys) and one font (Geist). The grid goes from 1 column on phones to 4 on
  wide screens, and the Navbar collapses into a menu button below 640 px.

## Project structure

```
app/
  layout.tsx                  Navbar + Footer around every page, FavoritesProvider
  page.tsx                    Home: search and browse
  favorites/page.tsx          Saved recipes
  recipe/[id]/page.tsx        Recipe details (dynamic route)
  not-found.tsx               Unknown page or recipe
components/                   One folder per component
  Navbar/  NavLinks/  NavLinksFallback/  Footer/
  RecipeBrowser/  SearchBar/  CategoryFilter/  RecipeResults/  RecipeGrid/  RecipeCard/
  RecipeDetails/  RecipeDetailsSkeleton/  IngredientChecklist/
  FavoriteButton/  FavoritesList/
context/
  FavoritesContext.tsx        FavoritesProvider + useFavorites
utils/
  localStorage.ts             loadFavorites / saveFavorites
lib/mealdb/                   TheMealDB requests and types
public/assets/                Logo
screenshots/                  Phase 1 screenshots
```

## TheMealDB endpoints used

| Endpoint | Used for |
| --- | --- |
| `search.php?s={name}` | Search results (an empty name returns a starter list) |
| `categories.php` | Category chips |
| `filter.php?c={category}` | Recipes in a category |
| `lookup.php?i={id}` | Recipe details page |

## Running locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts: `npm run build` (production build), `npm start` (serve the build),
`npm run lint`.

## Screenshots

Home page

![Home page](screenshots/01-home.png)

Search and category filter (interactive)

![Search for chicken filtered by the Chicken category](screenshots/02-search-and-filter.png)

Recipe details

![Recipe details page](screenshots/03-recipe-details.png)

Ingredient checklist (interactive)

![Ingredient checklist with three items ticked](screenshots/04-ingredient-checklist.png)

Favourites page

![Favourites page with three saved recipes](screenshots/05-favourites.png)

Mobile layout with the menu open

![Home page on a phone with the menu open](screenshots/06-mobile-menu.png)
