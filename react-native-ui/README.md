# Dolingo Onboarding Screen (React Native + TypeScript)

This folder contains a TypeScript React Native screen matching the design shown in the screenshot.

## File

- `DolingoOnboardingScreen.tsx`

## Quick usage

Import and render the screen in your app:

```tsx
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import DolingoOnboardingScreen from './react-native-ui/DolingoOnboardingScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <DolingoOnboardingScreen />
    </SafeAreaProvider>
  );
}
```

## Notes

- Works with standard React Native components (no extra UI library needed).
- Avatar images use public placeholder URLs from `randomuser.me`.
- If you want 1:1 pixel-perfect matching, replace fonts and image assets with your original design files.
