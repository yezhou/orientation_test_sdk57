# Android fullscreen orientation hit-test repro

This project is a minimal Expo SDK 57 reproduction for a
`react-native-screens` Android orientation regression.

## Environment

- Expo SDK 57
- React Native 0.86
- `react-native-screens` 4.25.2
- `expo-router` native `Stack`
- `expo-video` fullscreen with landscape orientation

Real-device recording:

```text
android-real-device-fullscreen-orientation-touch-regression.mp4
```

## Run

```bash
npm install
npm run android -- --device Pixel_5_API_35
```

The Android 15 AVD used locally is `Pixel_5_API_35`.

## Steps

1. Open `Workspace`.
2. Tap a few rows and verify their tap counters update.
3. Open `Video player`.
4. Tap `Enter fullscreen`.
5. Exit fullscreen with native video controls.
6. Tap `Back to workspace`.
7. Tap workspace rows again.

## Expected

Workspace row counters continue to update.

## Bug

With the upstream `react-native-screens@4.25.2` default behavior, the previous
screen content area can stop receiving reliable taps after the fullscreen
orientation transition. Native header controls remain responsive.
