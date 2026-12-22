import { DarkTheme, router, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Pressable, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BottomNav } from '@/components/bottom-nav';
import { AText } from '@/components/ui';
import { Colors } from '@/constants/theme';
import { keepStorage } from '@/lib/backup-file';
import { useAppFonts } from '@/lib/fonts';
import { loadStore, useStoreLoaded } from '@/lib/store';

SplashScreen.preventAutoHideAsync().catch(() => {});

const theme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: Colors.bg, card: Colors.bg, text: Colors.text, border: Colors.bg, primary: Colors.primary },
};

export default function RootLayout() {
  const storeLoaded = useStoreLoaded();
  const fontsLoaded = useAppFonts();
  const loaded = storeLoaded && fontsLoaded;

  useEffect(() => {
    loadStore();
    keepStorage();
  }, []);

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync().catch(() => {});
  }, [loaded]);

  if (!loaded) return null;

  return (
    <SafeAreaProvider>
      <ThemeProvider value={theme}>
        <StatusBar style="light" />
        <View style={{ flex: 1, backgroundColor: Colors.bg }}>
          <Stack
            screenOptions={({ navigation }) => ({
              // Opened from a link or after a refresh: no history, so offer the home screen instead.
              headerLeft: navigation.canGoBack() ? undefined : () => <HomeButton />,
              headerStyle: { backgroundColor: Colors.bg },
              headerTintColor: Colors.text,
              headerTitleAlign: 'center',
              headerTitleStyle: { fontWeight: '800' },
              headerShadowVisible: false,
              contentStyle: { backgroundColor: Colors.bg },
              animation: 'fade',
            })}>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="placement/index" options={{ title: 'اختبار تحديد المستوى' }} />
            <Stack.Screen name="reading/index" options={{ headerShown: false }} />
            <Stack.Screen name="reading/[id]" options={{ title: 'القراءة' }} />
            <Stack.Screen name="reading/paste" options={{ title: 'الصق نصك' }} />
            <Stack.Screen name="lists/index" options={{ headerShown: false }} />
            <Stack.Screen name="cards/index" options={{ headerShown: false }} />
            <Stack.Screen name="listening/index" options={{ title: 'الاستماع' }} />
            <Stack.Screen name="writing/index" options={{ title: 'الكتابة' }} />
            <Stack.Screen name="writing/free" options={{ title: 'كتابة حرة' }} />
            <Stack.Screen name="writing/dictation" options={{ title: 'إملاء من السماع' }} />
            <Stack.Screen name="writing/quiz" options={{ title: 'Pop Quiz' }} />
            <Stack.Screen name="settings" options={{ title: 'الإعدادات' }} />
            <Stack.Screen name="listening/[id]" options={{ title: 'الاستماع' }} />
            <Stack.Screen name="cards/review" options={{ title: 'المراجعة' }} />
            <Stack.Screen name="grammar/index" options={{ title: '' }} />
            <Stack.Screen name="grammar/[id]" options={{ title: 'درس' }} />
            <Stack.Screen name="reading/voa" options={{ title: 'استيراد من VOA' }} />
            <Stack.Screen name="youtube/index" options={{ title: '' }} />
            <Stack.Screen name="youtube/add" options={{ title: 'أضف فيديو' }} />
            <Stack.Screen name="youtube/[id]" options={{ title: 'يوتيوب' }} />
            <Stack.Screen name="speaking/index" options={{ title: 'المحادثة' }} />
            <Stack.Screen name="speaking/[id]" options={{ title: 'المحادثة' }} />
            <Stack.Screen name="words/index" options={{ title: '' }} />
            <Stack.Screen name="words/[level]" options={{ title: 'الكلمات' }} />
            <Stack.Screen name="words/word" options={{ title: 'كلمة' }} />
            <Stack.Screen name="words/review" options={{ title: 'مذاكرة الكلمات' }} />
          </Stack>
          <BottomNav />
        </View>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function HomeButton() {
  return (
    <Pressable
      onPress={() => router.replace('/')}
      accessibilityRole="button"
      accessibilityLabel="الرئيسية"
      hitSlop={8}
      style={({ pressed }) => ({ paddingHorizontal: 12, paddingVertical: 6, opacity: pressed ? 0.6 : 1 })}>
      <AText style={{ fontSize: 15, fontWeight: '700' }}>🏠 الرئيسية</AText>
    </Pressable>
  );
}
