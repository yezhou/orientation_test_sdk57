# orientation_test_sdk57

Minimal Expo SDK 57 reproduction for an Android `react-native-screens`
orientation regression after `expo-video` fullscreen playback.

Related upstream issue:
https://github.com/software-mansion/react-native-screens/issues/4289

## Environment

- Expo SDK 57
- React Native 0.86.0
- `react-native-screens` 4.25.2
- `expo-router` native `Stack`
- `expo-video` fullscreen with landscape orientation
- Android only

The project intentionally keeps the upstream default behavior:

```text
androidResetScreenShadowStateOnOrientationChangeEnabled === true
```

## Video

Real-device recording:

```text
android-real-device-fullscreen-orientation-touch-regression.mp4
```

The video shows the workspace content responding to taps before fullscreen,
then becoming unreliable after entering/exiting fullscreen video and returning
to the previous screen. Native header controls still work.

## Run

```bash
npm install
npm run android -- --device Pixel_5_API_34
```

Also tested locally with:

```bash
npm run android -- --device Pixel_5_API_35
```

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

## Actual

After the fullscreen orientation transition, the previous screen content area
can stop receiving reliable taps. Native header controls remain responsive.

## Workaround observed in the original app

Keeping `react-native-screens@4.25.2`, changing the default value of
`androidResetScreenShadowStateOnOrientationChangeEnabled` from `true` to
`false` fixes the issue in the original app.
