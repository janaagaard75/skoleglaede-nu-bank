# Skoleglæde.nu Bank

A virtual wallet for a school game about private economy, built with Expo and React Native for iOS and Android. The user interface is in Danish; code, comments and commit messages are in English.

## Expo

The app uses Expo SDK 58. Read the docs for that version at <https://docs.expo.dev/versions/v58.0.0/> before using an Expo API.

- Expo decides the versions of `expo-*`, `react`, `react-native`, `react-native-*`, `@types/react` and `typescript`. Check them with `npx expo install --check`, and run `npx expo-doctor` after changing dependencies or `app.json`.
- `ios/` and `android/` are generated and must not be committed. Change `app.json` instead.
- `runtimeVersion` follows the SDK version, so an SDK upgrade only reaches users through a new store release.

## Checks

CI runs these on every pull request, and lint allows no warnings:

```sh
yarn check-types
yarn check-lint
yarn check-formatting
```

There are no automated tests. After changing navigation, layout, gestures or dependencies, try a transfer with the slide button on both iOS and Android.

## Easy to break

- `SlideButton` is dragged to the right, which is also the iOS back gesture. Keep `fullScreenGestureEnabled: false` in `src/App.tsx`, or the swipe goes back instead of performing the action.
- Android draws behind the navigation bar. Put buttons at the bottom of a screen inside `BottomButtonArea`.
- `credit` and `savings` are the SecureStore keys for the amounts on users' phones. Renaming them resets the wallets.
- The QR codes are printed and in use. `parseCodeValue` must keep accepting the values in `generate-qr-codes.ts`.

## Dependencies

These are held back on purpose:

- `eslint` 9: `eslint-plugin-react` and `eslint-plugin-react-native` do not support version 10.
- `eslint-plugin-react-hooks` 6.0.0-rc.1: later versions lack the `react-hooks/react-compiler` rule that `eslint.config.mjs` uses.
- `eslint-plugin-react-hooks-extra` 1: version 2 moved or merged the rules that `eslint.config.mjs` uses.
- `eslint-plugin-perfectionist` 4: version 5 sorts enums differently and reports `TransferScreen.tsx`.

To refresh transitive dependencies, empty `yarn.lock` and run `yarn install`. Do not delete the file in a worktree under `.claude/worktrees`, because Yarn then picks up the main checkout instead.
