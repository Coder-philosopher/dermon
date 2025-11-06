# Building APK for Android

## Prerequisites

1. **Install EAS CLI** (Expo Application Services)
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo**
   ```bash
   eas login
   ```
   (Create an account at https://expo.dev if you don't have one - it's free)

3. **Configure your project**
   ```bash
   eas build:configure
   ```

## Method 1: Build APK using EAS Build (Recommended)

### For Testing/Preview (APK):
```bash
npm run build:android
```
or
```bash
eas build --platform android --profile preview
```

### For Production (APK):
```bash
npm run build:android:prod
```
or
```bash
eas build --platform android --profile production
```

The build will be done in the cloud. You'll get a download link when it's complete.

## Method 2: Local Build (Advanced)

If you want to build locally, you need Android Studio and Android SDK:

1. **Install Android Studio** from https://developer.android.com/studio

2. **Set up environment variables:**
   - `ANDROID_HOME` - path to Android SDK
   - Add to PATH: `$ANDROID_HOME/tools` and `$ANDROID_HOME/platform-tools`

3. **Build locally:**
   ```bash
   eas build --platform android --profile preview --local
   ```

## Method 3: Using Expo Go (Development Only)

For quick testing during development:
```bash
npm start
```
Then scan QR code with Expo Go app on your Android device.

## Download Your APK

After the build completes:
1. You'll receive a link in the terminal
2. Or check your builds at: https://expo.dev/accounts/[your-username]/projects/dermon/builds
3. Download the APK file
4. Install on Android device (enable "Install from unknown sources" if needed)

## Notes

- **Package Name**: Currently set to `com.dermon.app` (change in `app.json` if needed)
- **Version**: Update `versionCode` in `app.json` for each new release
- **Signing**: Production builds will be signed automatically by EAS
- **Build Time**: First build takes ~15-20 minutes, subsequent builds are faster

## Troubleshooting

- If build fails, check the logs in the Expo dashboard
- Make sure all dependencies are compatible with Expo SDK 54
- For camera permissions, ensure they're listed in `app.json` (already added)

