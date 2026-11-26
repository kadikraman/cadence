# Cadence

Cadence is a recurring task tracker for iOS and Android that does not nag. It keeps the rhythm of recurring life quietly on your Home Screen.

[App Store](https://apps.apple.com/app/id6754192837) · [Google Play](https://play.google.com/store/apps/details?id=dev.kadi.cadence) · [Website](https://cadence.kadi.dev)

<p>
  <img src="docs/widget.jpg" width="250" alt="Cadence home screen widget" />
  <img src="docs/tasks.jpg" width="250" alt="Cadence task list" />
  <img src="docs/stats.jpg" width="250" alt="Cadence stats screen" />
</p>

The source is shared to read and learn from. All rights reserved.

## Features

- Recurring and one-off tasks, each with its own cadence
- Home screen widgets on iOS and Android
- Stats on how often you complete each task on time
- Local-first storage, with optional sync through your own iCloud or Google Drive and JSON export
- [Agentic CI](#agentic-ci): coding agents test pull requests and triage bugs on cloud simulators

## Tech stack

- Expo SDK 58 with Expo Router, React Native 0.88 and React 19
- TypeScript
- [react-native-unistyles](https://www.unistyl.es/) for styling
- [zustand](https://github.com/pmndrs/zustand) for state
- [expo-widgets](https://docs.expo.dev/versions/latest/sdk/widgets/) for the iOS widget
- [react-native-android-widget](https://github.com/sAleksovski/react-native-android-widget) for the Android widget
- Sentry for error reporting
- Bun as the package manager

## Layout

This is a Bun workspace monorepo.

```
apps/cadence/     iOS and Android app
├── src/
│   ├── app/         Expo Router pages
│   ├── screens/     Screen components rendered by app/ routes
│   ├── components/  Shared UI components
│   ├── contexts/    React context providers (theme, widget)
│   ├── stores/      Zustand stores and reducers
│   ├── lib/         App-wide helpers and shared types
│   ├── utils/       Pure utilities (date handling, task status, stats)
│   └── widgets/     Widget components (ios/ for expo-widgets, rest is Android)
└── .eas/            Agentic CI workflows and agent prompts
apps/marketing/   Marketing site (Expo Router web export)
```

## Getting started

```bash
bun install
bun run start     # Expo dev server
bun run ios       # build and run on iOS
bun run android   # build and run on Android
```

Add packages with `npx expo install <package>` from inside the workspace, so versions stay aligned with the Expo SDK.

## Scripts

Run these from the repo root.

- `bun run start`, `bun run ios`, `bun run android` run the cadence app
- `bun run test` runs the cadence tests
- `bun run lint` runs ESLint on cadence
- `bun run marketing` starts the marketing site
- `bun run marketing:build` exports the marketing site for web
- `bun run format` formats the repo with Prettier

## Environment

The app reads `EXPO_PUBLIC_SENTRY_DSN` at build time. For local dev, put it in `apps/cadence/.env.local`, which git ignores. For EAS Build, also set `SENTRY_AUTH_TOKEN` as a project secret so release builds can upload source maps. Sentry is off in development builds.

## Agentic CI

`apps/cadence/.eas/` holds EAS workflows that run coding agents on cloud simulators. A label on a pull request starts an agent that tests the change on iOS or Android and comments with a verdict. Other workflows reproduce bug reports and turn labeled issues into pull requests. See [AGENTS.md](AGENTS.md) for details.
