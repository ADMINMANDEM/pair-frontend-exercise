# Decision Log

## Where do you coerce mins to a number and why there?

Mins coercion happens in `SessionItem.tsx` at render time using `Number(session.mins)`. Data comes as strings from JSON, and coercion at the component level keeps transformation close to display. Simple one-line transformation doesn't warrant a separate utility.

## How did you implement the debounce and why did you choose that approach?

Debounce is implemented as a utility function (`src/utils/debounce.ts`) using a closure to maintain the timeout reference. In `SearchBar.tsx`, `useMemo` creates the debounced function once, and `useEffect` calls it when the query changes. This approach keeps the debounce logic reusable and testable, uses a simple setTimeout/clearTimeout pattern, and provides race-condition safety by clearing previous timeouts.

## If two sessions share the same popularity, what guarantees their relative order?

Stable sort uses original index position as secondary sort key. When two sessions have equal popularity, sort falls back to comparing indices in `filteredSessions` using `indexOf()`. Preserves original JSON order.

## What's your approach to accessibility for the toggle?

Toggle uses `<button>` with `role="switch"` and `aria-checked`. Includes `aria-label` describing action and state. Keyboard support via `onKeyDown` for Space/Enter. Visual focus uses CSS `:focus` with 2px outline. Clear visual states (✓/○) follow WCAG guidelines.
