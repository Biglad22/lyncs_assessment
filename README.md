# Personal Finance Tracker

A simple personal finance tracker built with React + TypeScript + Vite. The app helps users visualize monthly income and expenses, manage transactions, and explore spending by category.

## Key Features

- Track transactions (income and expenses)
- Categorize transactions and assign colors to categories
- Monthly summary and charts (bar/pie)
- Create and edit transactions
- Lightweight, component-driven UI

## Tech stack

- React + TypeScript
- Vite
- CSS for styling

## App architecture (high-level)

- Pages / Routes: top-level screens (Home, Transactions, Balance, Expense breakdown, Individual transaction)
- Components: small, focused UI components (cards, charts, modals, form fields)
- Lib / Utils: formatting helpers, date and currency helpers
- Types: shared TypeScript types for domain models
- Assets / Data: static assets and sample data for development

Component responsibilities

- Pages: orchestrate data loading and pass data into presentational components
- Presentational components: render UI and emit events
- Containers / modals: handle forms and validation
- Utilities: provide small pure helpers for formatting and aggregation

## Folder structure

The project follows a predictable folder layout (existing):

- src/
  - assets/ (images, dummy data)
  - components/
    - balance-page/ (charts, top-up modal)
    - expense-page/ (category icons, category list)
    - home/ (summary cards, wallet card)
    - nav/ (navigation components)
    - transactions/ (transaction list, card, modals, charts)
    - ui/ (reusable UI atoms: inputs, buttons, labels, dialogs, etc.)
  - lib/ (formatters, utility functions)
  - routes/ (page components used by the router)
  - styles/ (global CSS)
  - types/ (TypeScript domain types)

## Data modeling recommendations

Keep data normalized and minimal. Core models:

- ExpenseCategory
  - id: string (UUID)
  - name: string (e.g., "Groceries")
  - color: string (HEX or CSS color, e.g., "#FF6B6B")
  - icon?: string (optional icon id or URL)
  - parentId?: string (optional, for hierarchical categories)

- Transaction
  - id: string (UUID)
  - amount: number (positive for income, negative for expense OR use type)
  - type: 'income' | 'expense'
  - date: string (ISO 8601)
  - description?: string
  - categoryId?: string (references ExpenseCategory.id)
  - walletId?: string (if multiple wallets/accounts)

- Wallet / Account (optional)
  - id: string
  - name: string
  - balance: number

Principles

- Reference categories by id on transactions rather than embedding full category objects. This keeps storage small and enables category updates (like color changes) to apply to all related transactions.
- Store color on the category object. When rendering a transaction, look up category.color. Do not store color redundantly on each transaction.
- Allow transactions to have a null/unknown category (e.g., Uncategorized) and treat that as a special category id.

Color and category handling best practices

- Provide a curated palette of accessible colors (use visually distinct hues and ensure color contrast for labels).
- Store colors as hex strings on category records (e.g. "#4F46E5").
- When users create custom categories, assign them either a color chosen by the user or an automatically-picked color from the palette.
- Avoid using color as the unique identifier for categories — use an id instead.
- For charts, consistently map category.id -> color so colors do not shift between renders.
- Offer an "Uncategorized" default category with a neutral color.

Example TypeScript types (conceptual)

interface ExpenseCategory {
  id: string;
  name: string;
  color: string; // '#rrggbb'
  icon?: string;
}

interface Transaction {
  id: string;
  amount: number;
  type: 'income' | 'expense';
  date: string; // ISO
  description?: string;
  categoryId?: string;
}

Data flow for rendering a transaction list or chart

1. Load transactions and categories (from local storage, API, or dummy data).
2. Build a category map: Record<string, ExpenseCategory> for O(1) lookups.
3. For each transaction, resolve category: const cat = categoriesMap[transaction.categoryId] || defaultCategory
4. Render transaction with cat.name and cat.color
5. For charts, aggregate by categoryId, then map aggregated rows to colors using the same categoriesMap

Storage & sync

- If storing locally, keep two separate arrays: categories[] and transactions[].
- For remote APIs, provide endpoints to CRUD categories and transactions separately.

Implementation tips

- Keep the color palette centralized (lib/colors.ts) and import it where needed.
- Normalize data in state (e.g., use a categories map and a transactions list) to simplify lookups and updates.
- Persist only ids and primitive values; use lookups to display related metadata.

## What I built and why

A lightweight personal finance tracker that lets users record transactions, group them by categories, and visualize monthly income and expenses with charts. Design choices were driven by simplicity, performance, and maintainability:

- Normalized data (categories separate from transactions) keeps updates simple and storage compact.
- Category color is stored on the category object so a single change updates all related transactions and charts.
- Centralized color palette (lib/colors.ts) ensures consistent visuals across components and charts.
- Component-driven structure keeps UI small, testable, and reusable.

I used the RADIO approach to design the system.

## What I'd improve with more time

- Add offline mode with local cache + sync and conflict resolution.
- Implement robust data fetching (remote API), optimistic updates, and background sync.
- Add internationalization: multi-currency support and translations for different languages.
- Improve accessibility, add automated tests, and refine UX (category suggestions, better onboarding).

## Challenges faced

The major challenge was deciding on the UI design — balancing clarity, compactness, color choices, and responsive behavior for different screen sizes.

## Time spent (approx.)

Approximately 24 hours


