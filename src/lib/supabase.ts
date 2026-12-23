// Supabase client helper supporting both build-time EXPO_PUBLIC_* env vars
// and optional runtime configuration persisted in AsyncStorage.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const CONFIG_STORAGE_KEY = 'enapp-supabase-config-v1';

const ENV_URL = (process.env.EXPO_PUBLIC_SUPABASE_URL ?? '').trim();
const ENV_ANON_KEY = (process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '').trim();

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  source: 'env' | 'storage';
}

interface StoredConfig {
  url: string;
  anonKey: string;
}

let runtimeLoaded = false;
let runtimeConfig: StoredConfig | null = null;
let cachedClient: SupabaseClient | null = null;
let cachedClientKey: string | null = null;

function isValidUrl(value: string): boolean {
  return /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(value);
}

async function loadRuntimeConfig(): Promise<StoredConfig | null> {
  if (runtimeLoaded) return runtimeConfig;
  try {
    const raw = await AsyncStorage.getItem(CONFIG_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredConfig>;
      const url = typeof parsed.url === 'string' ? parsed.url.trim() : '';
      const anonKey = typeof parsed.anonKey === 'string' ? parsed.anonKey.trim() : '';
      if (isValidUrl(url) && anonKey.length > 0) {
        runtimeConfig = { url, anonKey };
      }
    }
  } catch {
    runtimeConfig = null;
  }
  runtimeLoaded = true;
  return runtimeConfig;
}

/** True when Supabase credentials were injected at build time via EXPO_PUBLIC_* env vars. */
export function hasEnvSupabaseConfig(): boolean {
  return isValidUrl(ENV_URL) && ENV_ANON_KEY.length > 0;
}

/** Returns the active Supabase config (env vars take precedence over AsyncStorage). */
export async function getSupabaseConfig(): Promise<SupabaseConfig | null> {
  if (hasEnvSupabaseConfig()) {
    return { url: ENV_URL, anonKey: ENV_ANON_KEY, source: 'env' };
  }
  const stored = await loadRuntimeConfig();
  if (!stored) return null;
  return { url: stored.url, anonKey: stored.anonKey, source: 'storage' };
}

/** Whether Supabase is configured either through env vars or saved runtime settings. */
export async function isSupabaseConfigured(): Promise<boolean> {
  return (await getSupabaseConfig()) !== null;
}

/** Persist optional runtime Supabase config in AsyncStorage (useful on static builds). */
export async function saveSupabaseConfig(url: string, anonKey: string): Promise<void> {
  const cleanUrl = url.trim().replace(/\/+$/, '');
  const cleanKey = anonKey.trim();
  if (!isValidUrl(cleanUrl)) {
    throw new Error('رابط مشروع Supabase غير صالح. لازم يبدأ بـ https://');
  }
  if (!cleanKey) {
    throw new Error('مفتاح Anon Key مطلوب.');
  }
  const next: StoredConfig = { url: cleanUrl, anonKey: cleanKey };
  await AsyncStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(next));
  runtimeConfig = next;
  runtimeLoaded = true;
  cachedClient = null;
  cachedClientKey = null;
}

/** Remove runtime Supabase config from AsyncStorage and reset the cached client. */
export async function clearSupabaseConfig(): Promise<void> {
  await AsyncStorage.removeItem(CONFIG_STORAGE_KEY);
  runtimeConfig = null;
  runtimeLoaded = true;
  cachedClient = null;
  cachedClientKey = null;
}

/** Returns a configured Supabase client using AsyncStorage for session persistence, or null. */
export async function getSupabase(): Promise<SupabaseClient | null> {
  const config = await getSupabaseConfig();
  if (!config) return null;

  const key = `${config.url}::${config.anonKey}`;
  if (cachedClient && cachedClientKey === key) return cachedClient;

  cachedClient = createClient(config.url, config.anonKey, {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
  cachedClientKey = key;
  return cachedClient;
}
