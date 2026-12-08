import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { Colors } from '@/constants/theme';
import { loadStore, useStoreLoaded } from '@/lib/store';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const loaded = useStoreLoaded();

  useEffect(() => {
    loadStore().finally(() => SplashScreen.hideAsync().catch(() => {}));
  }, []);

  if (!loaded) return null;

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.card },
          headerTintColor: Colors.text,
          headerTitleAlign: 'center',
          contentStyle: { backgroundColor: Colors.bg },
        }}>
        <Stack.Screen name="index" options={{ title: 'EN APP' }} />
        <Stack.Screen name="placement/index" options={{ title: 'اختبار تحديد المستوى' }} />
        <Stack.Screen name="reading/index" options={{ title: 'القراءة' }} />
        <Stack.Screen name="reading/[id]" options={{ title: 'القراءة' }} />
        <Stack.Screen name="reading/paste" options={{ title: 'الصق نصك' }} />
        <Stack.Screen name="lists/index" options={{ title: 'قوائمي' }} />
      </Stack>
    </>
  );
}
