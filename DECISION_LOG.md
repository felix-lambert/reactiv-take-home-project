# Decision Log

## AI Usage

AI (Claude) was used as a pair-programming partner throughout this exercise. Here's how:

- **Scaffolding**: AI generated the initial project structure, boilerplate types derived from the Shopify JSON feed, and the theme token system. This saved significant setup time.
- **Design research**: AI browsed the Reactiv store (shop.reactivapp.com) and researched Shopify Shop app UX patterns to inform design decisions — Sale badges, "in cart" quantity indicators, shipping notes, and sticky bottom CTAs were all adopted from these references.
- **Component authoring**: AI drafted first versions of all UI components. Each was reviewed and adjusted for accessibility attributes, animation tuning, and edge cases (e.g., Badge capping at 99+, NetworkImage error fallback).
- **Test authoring**: AI wrote the initial test suite. Tests were reviewed to ensure they cover meaningful behavior, not just structure.
- **TypeScript fixes**: The AI flagged and resolved TS errors from API mismatches (e.g., `AsyncStorage.multiSet` removed in v3, `headerBackTitleVisible` renamed in react-navigation 7).

## What I Changed or Rejected

1. **Rejected Expo**: The requirements explicitly state pure React Native. AI initially suggested Expo-compatible patterns; these were corrected.
2. **Rejected external UI libraries**: AI suggested react-native-reanimated for animations. Kept to built-in `Animated` API to honor the "no external UI component libraries" constraint.
3. **Simplified offline caching**: AI proposed `@tanstack/query-persist-client` with a custom AsyncStorage persister. This was swapped for a simpler manual seed approach — the TanStack persist plugin adds complexity (serialization versioning, hydration timing) that isn't justified for 4 products. Manual seeding is transparent and easy to debug.
4. **Cart line item structure**: AI initially stored only `variantId` in the cart and resolved product data on render. Changed to store denormalized data (`productTitle`, `variantTitle`, `price`, `imageUrl`) so the cart works fully offline even if the product cache is stale.
5. **Variant unavailability logic**: AI's first pass disabled options globally. Refined to check unavailability *relative to current selections* — if Color=Black is selected, only sizes unavailable in Black are dimmed, not all unavailable sizes across all colors.

## Key Technical Tradeoffs

| Decision | Tradeoff | Rationale |
|---|---|---|
| **TanStack Query for products** | More dependencies vs. manual fetch + state | Built-in retry, stale-while-revalidate, and background refetch outweigh the bundle cost. Aligns with the "unreliable network" requirement. |
| **Zustand over Context** | Extra library vs. built-in React | Zustand's `persist` middleware + selector-based re-renders provide cart persistence and performance with minimal boilerplate. Context would require manual AsyncStorage sync and memoization. |
| **Denormalized cart items** | Storage duplication vs. offline resilience | Storing price/title/image on the cart line item means the cart screen renders correctly even if the product cache is evicted or outdated. |
| **Manual AsyncStorage cache vs. TanStack persist** | Less automatic vs. simpler mental model | For a small catalog, manually writing/reading JSON is easier to reason about and debug than the TanStack persist plugin's hydration lifecycle. |
| **No `react-native-fast-image`** | Slower image loading vs. no extra native dep | The built-in `<Image>` is sufficient for this scope. `FastImage` would help at scale. |
| **Animated API vs. Reanimated** | Limited animation capability vs. no extra native dependency | The press scale animation is simple enough for the JS-driven Animated API. Reanimated would be needed for gesture-driven animations. |

## What I Would Improve With More Time

1. **Comprehensive test coverage**: Add integration tests for screens using `@testing-library/react-native`, testing the full user flow (catalog → details → add to cart → cart screen).
2. **Image caching**: Integrate `react-native-fast-image` for aggressive image caching and progressive loading with blur placeholders.
3. **Haptic feedback**: Add haptic feedback on add-to-cart and quantity changes using `react-native-haptic-feedback`.
4. **Cart undo pattern**: Instead of immediately removing items when quantity hits 0, show a snackbar with an undo action (like Gmail delete).
5. **Search and filtering**: Add a search bar to the catalog and filter by collection/tag.
6. **Animated transitions**: Shared element transitions between catalog card and detail screen image using react-native-reanimated.
7. **Error boundaries**: Add React error boundaries around each screen to prevent full-app crashes from rendering errors.
8. **E2E tests**: Add Detox or Maestro end-to-end tests for critical user flows.
9. **Network status indicator**: Show a subtle banner when offline (using `@react-native-community/netinfo`) so users know they're viewing cached data.
10. **Accessibility audit**: Run a full VoiceOver/TalkBack audit. Current implementation covers `accessibilityRole`, `accessibilityLabel`, `accessibilityHint`, and `accessibilityState` on interactive elements, but a manual audit would catch edge cases.
