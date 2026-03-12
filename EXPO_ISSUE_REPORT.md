# iOS NativeTabs Search tab does not activate keyboard on first entry after cold launch

## Summary
In an Expo Router app using NativeTabs search role with a nested Stack and Stack.SearchBar, the first entry into the Search route after cold launch can render the native bottom search UI without opening the keyboard.

## Repro repo/files
Minimal app built from `create-expo-app` tabs template, with only:
- `NativeTabs.Trigger name="search" role="search"`
- `app/(tabs)/search/_layout.tsx` returning `<Stack />`
- `app/(tabs)/search/index.tsx` using `<Stack.SearchBar placement="automatic" ... />`

Key files:
- `app/(tabs)/_layout.tsx`
- `app/(tabs)/search/_layout.tsx`
- `app/(tabs)/search/index.tsx`

## Environment
- Expo SDK: `55.0.6` (declared `~55.0.4`)
- expo-router: `55.0.5` (declared `~55.0.3`)
- react-native: `0.83.2`
- react-native-screens: `4.23.0`
- @react-navigation/native: `7.1.33`
- Xcode: `26.3 (17C529)`
- iOS Simulator runtime: `iOS 26.2`
- Device used: `iPhone 17 Pro`

## Steps to reproduce
1. Start from a cold launch.
2. Open app on Home tab.
3. Enter Search route first.
4. Observe whether native bottom search control opens keyboard immediately.
5. Leave Search and return.
6. Compare behavior.

## Expected
First entry into Search should activate native search and open keyboard immediately.

## Actual
Native bottom search UI appears, but keyboard does not open on first Search entry in cold-launch flow.

## Notes
No custom focus retry loops, no inline TextInput, no mini-player, no bottom accessory, no custom app logic.
