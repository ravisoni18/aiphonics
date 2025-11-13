# AiPhonics Setup Guide

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac) or Android Emulator

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Google Authentication

#### A. Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable **Google+ API**

#### B. Create OAuth 2.0 Credentials

1. Go to **Credentials** section
2. Click **Create Credentials** → **OAuth client ID**
3. Create credentials for each platform:

   **Web Application** (for Expo Go):
   - Authorized redirect URIs: `https://auth.expo.io/@your-username/aiphonics`

   **iOS**:
   - Bundle ID: `com.aiphonics.app`

   **Android**:
   - Package name: `com.aiphonics.app`
   - SHA-1 certificate fingerprint (for development):
     ```bash
     keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android
     ```

#### C. Update Configuration

Edit `src/services/googleAuth.ts` and replace the placeholders:

```typescript
const GOOGLE_CLIENT_ID = 'YOUR_WEB_CLIENT_ID';

export const googleAuthConfig = {
  clientId: 'YOUR_WEB_CLIENT_ID',
  iosClientId: 'YOUR_IOS_CLIENT_ID',
  androidClientId: 'YOUR_ANDROID_CLIENT_ID',
};
```

### 3. Add Assets (Optional)

Create the following asset files in the `assets/` directory:
- `icon.png` (1024x1024) - App icon
- `splash.png` (2048x2048) - Splash screen
- `adaptive-icon.png` (1024x1024) - Android adaptive icon
- `favicon.png` (48x48) - Web favicon

Or use the default Expo assets by running:
```bash
expo install expo-asset
```

### 4. Platform-Specific Setup

#### iOS

1. Add `GoogleService-Info.plist` to project root (download from Firebase Console)
2. Run: `npx pod-install` (if using bare workflow)

#### Android

1. Add `google-services.json` to project root (download from Firebase Console)

## Running the App

### Start Development Server

```bash
npm start
# or
expo start
```

### Run on Specific Platform

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Project Structure

```
aiphonics/
├── src/
│   ├── context/         # React Context (Auth)
│   ├── navigation/      # Navigation setup
│   ├── screens/         # App screens
│   ├── services/        # API services (Google Auth)
│   ├── types/           # TypeScript types
│   └── components/      # Reusable components (to be added)
├── assets/              # Images, fonts, etc.
├── App.tsx              # Entry point
├── app.json             # Expo configuration
└── package.json         # Dependencies

```

## Features

### Current Implementation

✅ Google Authentication
✅ Login Screen with Google Sign-In
✅ Phonics Options Selection Screen with 5 categories:
   - Letter Sounds
   - Blending Sounds (br, sn, tr, ch, sh, th)
   - Two-Letter Words
   - Three-Letter Words
   - Four-Letter Words
✅ User session management
✅ Sign out functionality

### To Be Implemented

🔲 Individual phonics activity screens
🔲 Interactive sound playback
🔲 Progress tracking
🔲 Rewards and achievements
🔲 AI-powered personalized learning
🔲 Voice recognition for pronunciation practice

## Troubleshooting

### Google Sign-In Not Working

1. Verify client IDs are correctly configured
2. Check redirect URIs match your Expo configuration
3. Ensure Google+ API is enabled
4. For Android, verify SHA-1 fingerprint is correct

### Expo Go App Issues

If using Expo Go, make sure:
- You're logged into the same Expo account on CLI and mobile app
- The redirect URI includes your Expo username

### Module Resolution Errors

```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
expo start -c
```

## Development Tips

1. Use Expo Go app for quick testing during development
2. Test on both iOS and Android devices
3. Keep Google OAuth credentials secure (never commit to git)
4. Use environment variables for sensitive data in production

## Next Steps

1. Implement individual learning activities for each phonics category
2. Add sound playback for letter sounds
3. Create interactive word-building exercises
4. Implement progress tracking and user statistics
5. Add AI-powered features for personalized learning

## Support

For issues or questions:
- Check [Expo Documentation](https://docs.expo.dev/)
- Review [React Navigation Docs](https://reactnavigation.org/)
- Consult [Google Sign-In Guide](https://docs.expo.dev/guides/authentication/#google)

## License

This project is for educational purposes.
