# ReactiveShop

A mobile product browsing and shopping experience built with pure React Native and TypeScript. Browse a catalog of products, view details with variant selection, and manage a persistent cart — all with offline resilience.

## Setup Instructions

### Prerequisites

- Node.js >= 18
- Ruby >= 2.6.10 (for CocoaPods)
- Xcode 15+ (for iOS)
- Android Studio + SDK (for Android)
- CocoaPods (`gem install cocoapods`)

### Environment Variables

No environment variables required. The product feed URL is configured in `src/shared/constants/config.ts`.

### Installation

```bash
# Install JS dependencies
npm install

# Install iOS native dependencies
cd ios && bundle install && bundle exec pod install && cd ..
```

### Running the App

```bash
# iOS
npx react-native run-ios

# Android
npx react-native run-android

# Run tests
npm test
```

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                      App Shell                       │
│  SafeAreaProvider → QueryClientProvider → Navigator   │
└─────────────────────┬───────────────────────────────┘
                      │
        ┌─────────────┼─────────────┐
        ▼             ▼             ▼
   ┌─────────┐  ┌──────────┐  ┌─────────┐
   │ Catalog  │  │ Product  │  │  Cart   │
   │ Feature  │  │ Details  │  │ Feature │
   │          │  │ Feature  │  │         │
   └────┬─────┘  └────┬─────┘  └────┬────┘
        │              │             │
        ▼              ▼             ▼
   ┌─────────────────────────────────────┐
   │        Shared (components,          │
   │     viewModels, hooks, types,       │
   │       constants, theme, api)        │
   └────────────┬──────────┬─────────────┘
                │          │
        ┌───────▼──┐   ┌──▼──────────┐
        │ TanStack │   │  Zustand    │
        │  Query   │   │  Cart Store │
        │ (remote) │   │  (local)    │
        └───┬──────┘   └──┬──────────┘
            │              │
   ┌────────▼──────────────▼─────────┐
   │       AsyncStorage              │
   │  (offline cache + cart persist) │
   └─────────────────────────────────┘
```

### Project Structure

The codebase follows a **feature-sliced architecture** with clear boundaries between features and shared infrastructure.

```
src/
├── features/
│   ├── cart/
│   │   ├── components/        # CartLineItemRow, CartIcon, CartSummaryFooter
│   │   ├── hooks/             # useCartItemCount, useCartSummary
│   │   ├── stores/            # cartStore (Zustand), builders, selectors, types
│   │   ├── viewModels/        # cartLineItem.viewModel
│   │   └── CartScreen.tsx
│   ├── catalog/
│   │   ├── components/        # ProductCard, CatalogSkeleton
│   │   ├── viewModels/        # productCard.viewModel
│   │   └── CatalogScreen.tsx
│   ├── product-details/
│   │   ├── components/        # ImageGallery, DetailsSkeleton
│   │   ├── hooks/             # useVariantSelection
│   │   ├── stores/            # variantSelection (pure logic)
│   │   ├── viewModels/        # productDetails.viewModel
│   │   └── ProductDetailsScreen.tsx
│   └── products/
│       └── hooks/             # useProducts, useProduct, selectors
├── shared/
│   ├── api/                   # HTTP client, NetworkError, queryClient, persistence
│   ├── components/            # Button, PriceDisplay, Badge, OptionSelector,
│   │                          # QuantityStepper, NetworkImage, SkeletonPulse,
│   │                          # EmptyState, ErrorDisplay, PressableScale
│   ├── constants/             # config values, user-facing messages
│   ├── hooks/                 # useTemporaryFlag
│   ├── navigation/            # RootNavigator (type-safe)
│   ├── theme/                 # design tokens (colors, spacing, typography, etc.)
│   ├── types/                 # domain types (Product, Variant, Money, CartLineItem)
│   └── viewModels/            # money.viewModel (composable formatting/discount logic)
```

Each feature owns its screens, components, hooks, stores, and viewModels. Features import from `@shared/` for cross-cutting concerns but never from each other's internals (except the cart store, which product-details composes for "add to cart").

### Key Layers

| Layer | Responsibility | Tech |
|---|---|---|
| **Navigation** | Type-safe screen routing | React Navigation Native Stack |
| **Screens** | Feature-level composition of hooks + viewModels + components | React components |
| **Components** | Reusable, SRP-compliant UI primitives | React Native (no external UI libs) |
| **ViewModels** | Pure functions that transform domain data into display-ready structures | TypeScript (composable) |
| **Hooks** | Data fetching, caching, derived state, side-effect encapsulation | TanStack Query, custom hooks |
| **Stores** | Cart global state with persistence; variant selection logic | Zustand + AsyncStorage |
| **API** | HTTP client with user-friendly error classification, offline cache | fetch + AsyncStorage |
| **Types** | Shared domain models, separated from logic | TypeScript interfaces |
| **Theme** | Centralized design tokens (colors, spacing, typography, radii, shadows) | StyleSheet constants |

### State Management Strategy

- **Server state** (products): TanStack Query handles fetching, caching, background refetching, and retry with exponential backoff. On mount, cached products are seeded from AsyncStorage to enable offline browsing.
- **Client state** (cart): Zustand with the `persist` middleware auto-syncs to AsyncStorage, so the cart survives app restarts.

This separation keeps server and client concerns decoupled — composition over coupling.

### Path Aliases

Absolute imports are configured via `tsconfig.json` paths + `babel-plugin-module-resolver`:

- `@shared/*` → `src/shared/*`
- `@features/*` → `src/features/*`

### Domain Modeling Approach

The current modeling is intentionally simple: business logic lives in **composable pure functions** (viewModels and selectors) rather than class-based domain objects. ViewModels like `money.viewModel`, `productCard.viewModel`, and `productDetails.viewModel` compose each other to transform raw domain types into display-ready structures.

This works well at the current scale because the domain is narrow (products, variants, cart line items) and the logic is straightforward (formatting, discount calculations, availability checks). As the project grows — for example with promotions, inventory rules, shipping logic, or multi-currency support — this could evolve toward a **lightweight DDD** approach: introducing value objects (e.g. `Money`, `Price` as classes with behavior), small aggregates (e.g. `Cart` with invariant enforcement), and domain services, while keeping the functional composition style for presentation logic.

### Error Handling

- **API layer**: `NetworkError` classifies errors into user-friendly messages (offline, timeout, server error, not found) — the UI never shows raw HTTP status codes.
- **Screens**: Stale-while-revalidate pattern — if cached data exists, it's shown even when a background refetch fails. Full-screen error with retry only appears when there's no data at all.
- **TanStack Query**: Automatic retry (2 attempts, exponential backoff) before surfacing errors to the UI.

### Loading States

- **Skeleton placeholders**: `SkeletonPulse` (shared animated primitive) is composed by feature-specific skeletons (`CatalogSkeleton`, `DetailsSkeleton`) and by `NetworkImage` for consistent pulsing loading states.
- **Pull-to-refresh**: Catalog supports swipe-to-refresh with `RefreshControl`.
- **Button busy state**: `Button` accepts a `loading` prop that shows an `ActivityIndicator` and sets `accessibilityState.busy`.

## Notable Tradeoffs & Assumptions

1. **Flat product list vs. collection grouping**: The API returns a flat array. A grid of cards (using FlashList for performance) was chosen over collection-based grouping for simplicity. With more products, a section list or search/filter would be needed.

2. **Variant selection UX**: Options are presented as pill selectors. Unavailable combinations are visually dimmed but still tappable (following Shopify's pattern where users can see what exists even if it's sold out). The first *available* variant is pre-selected.

3. **Offline strategy**: Products are persisted to AsyncStorage after each successful fetch and seeded back into the TanStack Query cache on cold start. This is simpler than a full SQLite solution but sufficient for a small catalog.

4. **No checkout flow**: The cart displays totals but there's no checkout — intentionally left for the live session as instructed.

5. **Image gallery**: A horizontal paging FlatList with dot indicators handles multi-image products. For production, a pinch-to-zoom and video support would be ideal.

6. **Price display**: Compare-at prices show strikethrough with a discount percentage badge. The "from" prefix appears on catalog cards when a product has multiple price points.

7. **Cart quantity stepping**: Decrementing to 0 removes the item entirely (like the Shop app). No confirmation dialog — a snackbar undo pattern would be better for production.

8. **FlatList vs. FlashList**: FlashList is used for the product catalog (potentially large, virtualized grid). FlatList is used for the cart (small list of items where recycling overhead isn't justified).

9. **Types co-located with logic**: Every viewModel, component, and store has its types in a dedicated `.types.ts` file — types are never mixed with implementation.
