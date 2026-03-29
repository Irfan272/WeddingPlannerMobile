import 'react-native-url-polyfill/auto';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://xzmfktmmehlsnxhttepi.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh6bWZrdG1tZWhsc254aHR0ZXBpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM0NzEwNDIsImV4cCI6MjA4OTA0NzA0Mn0.gQVwqA_swXBSN-1aGRxcolDq7v4YeKNfk83_F-m9CPA";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});