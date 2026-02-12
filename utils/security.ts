
/**
 * Utilitaires de sécurité utilisant l'API Web Crypto
 */

// Génère un hash SHA-256 à partir d'une chaîne
export async function hashSHA256(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Gestion de la clé de chiffrement pour le localStorage
async function getEncryptionKey(): Promise<CryptoKey> {
  let keyData = localStorage.getItem('aladin_vault_key');
  if (!keyData) {
    const newKey = crypto.getRandomValues(new Uint8Array(16));
    keyData = btoa(String.fromCharCode(...newKey));
    localStorage.setItem('aladin_vault_key', keyData);
  }
  
  const rawKey = new Uint8Array(atob(keyData).split('').map(c => c.charCodeAt(0)));
  return await crypto.subtle.importKey(
    'raw',
    rawKey,
    { name: 'AES-GCM' },
    false,
    ['encrypt', 'decrypt']
  );
}

// Chiffre un objet JSON en base64
export async function encryptData(data: any): Promise<string> {
  const key = await getEncryptionKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(JSON.stringify(data));
  
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    encoded
  );

  const combined = new Uint8Array(iv.length + encrypted.byteLength);
  combined.set(iv);
  combined.set(new Uint8Array(encrypted), iv.length);
  
  return btoa(String.fromCharCode(...combined));
}

// Déchiffre une chaîne base64 en objet JSON
export async function decryptData(encryptedBase64: string): Promise<any | null> {
  try {
    const key = await getEncryptionKey();
    const combined = new Uint8Array(atob(encryptedBase64).split('').map(c => c.charCodeAt(0)));
    const iv = combined.slice(0, 12);
    const data = combined.slice(12);
    
    const decrypted = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      key,
      data
    );
    
    return JSON.parse(new TextDecoder().decode(decrypted));
  } catch (e) {
    console.error("Échec du déchiffrement des données", e);
    return null;
  }
}

// Validation stricte d'URL
export function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch {
    return false;
  }
}
