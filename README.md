# expo-video: `PlayerError` has only a localized message on iOS

1. `npm install`
2. `npx expo run:ios --configuration Release`
3. `xcrun simctl launch --terminate-running-process booted dev.repro.expovideoerrorcode -AppleLanguages "(fr)" -AppleLocale fr`

The screen shows the `error` object from `statusChange` for an unknown host and a refused connection.
Repeat step 3 with `en` to compare.
