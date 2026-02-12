
import { createClient } from '@supabase/supabase-js';

/**
 * Fonction sécurisée pour récupérer les variables d'environnement
 */
const getEnv = (name: string): string | undefined => {
  try {
    if (typeof process !== 'undefined' && process.env && process.env[name]) {
      return process.env[name];
    }
  } catch (e) { /* ignore */ }
  return undefined;
};

// Identifiants de projet Aladin QR
const DEFAULT_URL = 'https://gyvebdkgeloyhzhxzusx.supabase.co';
const DEFAULT_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd5dmViZGtlZ2xveWhoenh4dXN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAyOTQzODUsImV4cCI6MjA4NTg3MDM4NX0.zb8XMgGc3Um3k3ovUt8pVQ0IsmdfuT-3Txz6eOdssPU';

const supabaseUrl = getEnv('SUPABASE_URL') || DEFAULT_URL;
const supabaseAnonKey = getEnv('SUPABASE_ANON_KEY') || DEFAULT_KEY;

// Initialisation du client avec des options de retry
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
  global: {
    headers: { 'x-application-name': 'aladin-qr-pro' },
  }
});

export const checkSupabaseConfig = () => {
  const isValid = !!supabaseUrl && !!supabaseAnonKey && supabaseAnonKey.length > 50;
  if (!isValid) {
    console.error("Aladin QR : Configuration Supabase manquante ou erronée.");
  }
  return isValid;
};
