This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Application architecture

- Preserve the existing architecture and inspect nearby files before adding or changing code. Do not introduce a parallel pattern.
- Keep the data flow strict: `src/api/<feature>.api.ts` makes HTTP requests through the shared API client; `src/services/<feature>.service.ts` calls the API and may normalize or structure data and perform related orchestration; `src/stores/<feature>.store.ts` calls services.
- Stores must never make HTTP/API calls directly. Components and screens must never call API modules or services directly; they use store selectors/actions.
- Keep route files in `src/app/` short and focused on composing feature components and navigation. Extract screen UI into components rather than letting screen files grow.
- Group components by feature or responsibility under `src/components/<feature>/` (for example, `auth/`, `dashboard/`, `alerts/`, or `notifications/`). Do not scatter related components across the components directory.

## Component state

- When a component needs local React state, keep it in one object and one `useState` call: `const [state, set] = useState({ ... })`. Do not add separate `useState` calls for individual fields.
- Update one field without discarding the other state fields: `set(current => ({ ...current, field: value }))`.
- Use the appropriate store for shared application state; do not duplicate shared state in component-local state.

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
