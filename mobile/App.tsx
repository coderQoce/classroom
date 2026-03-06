import 'react-native-gesture-handler';

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';

import { RootNavigator } from './src/navigation/RootNavigator';
import { AnimatedSplash } from './src/screens/splash/AnimatedSplash';
import { SessionProvider } from './src/state/session';
import { ThemeProvider } from './src/theme/ThemeProvider';

export default function App() {
  const [showSplash, setShowSplash] = React.useState(true);

  React.useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        await SplashScreen.preventAutoHideAsync();
        if (!mounted) return;
        await SplashScreen.hideAsync();
      } catch {
        // ignore
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <ThemeProvider>
      <SessionProvider>
        <RootNavigator />
        {showSplash ? (
          <AnimatedSplash
            onDone={() => {
              setShowSplash(false);
            }}
          />
        ) : null}
        <StatusBar style="dark" />
      </SessionProvider>
    </ThemeProvider>
  );
}
