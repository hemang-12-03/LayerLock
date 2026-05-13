import CryptoJS from 'crypto-js';

export type AlgorithmType = 
  | 'base64' 
  | 'aes' 
  | 'des' 
  | 'tripledes' 
  | 'railfence' 
  | 'rsa'
  | 'reverse';

export interface Algorithm {
  id: string;
  name: string;
  type: AlgorithmType;
  description: string;
  category: 'encoding' | 'symmetric' | 'asymmetric' | 'cipher';
}

export const AVAILABLE_ALGORITHMS: Algorithm[] = [
  {
    id: 'base64',
    name: 'Base64',
    type: 'base64',
    description: 'Standard Base64 encoding',
    category: 'encoding',
  },
  {
    id: 'aes',
    name: 'AES-256',
    type: 'aes',
    description: 'Advanced Encryption Standard (256-bit)',
    category: 'symmetric',
  },
  {
    id: 'des',
    name: 'DES',
    type: 'des',
    description: 'Data Encryption Standard (Legacy)',
    category: 'symmetric',
  },
  {
    id: 'tripledes',
    name: '3DES',
    type: 'tripledes',
    description: 'Triple DES Encryption',
    category: 'symmetric',
  },
  {
    id: 'railfence',
    name: 'Rail Fence',
    type: 'railfence',
    description: 'Classical transposition cipher',
    category: 'cipher',
  },
  {
    id: 'reverse',
    name: 'Reverse',
    type: 'reverse',
    description: 'Simple text reversal',
    category: 'cipher',
  },
];

// Base64 Encoding/Decoding
function encodeBase64(text: string): string {
  return btoa(text);
}

function decodeBase64(text: string): string {
  return atob(text);
}

// AES Encryption/Decryption
function encryptAES(text: string, key: string): string {
  return CryptoJS.AES.encrypt(text, key).toString();
}

function decryptAES(ciphertext: string, key: string): string {
  const bytes = CryptoJS.AES.decrypt(ciphertext, key);
  return bytes.toString(CryptoJS.enc.Utf8);
}

// DES Encryption/Decryption
function encryptDES(text: string, key: string): string {
  return CryptoJS.DES.encrypt(text, key).toString();
}

function decryptDES(ciphertext: string, key: string): string {
  const bytes = CryptoJS.DES.decrypt(ciphertext, key);
  return bytes.toString(CryptoJS.enc.Utf8);
}

// Triple DES Encryption/Decryption
function encryptTripleDES(text: string, key: string): string {
  return CryptoJS.TripleDES.encrypt(text, key).toString();
}

function decryptTripleDES(ciphertext: string, key: string): string {
  const bytes = CryptoJS.TripleDES.decrypt(ciphertext, key);
  return bytes.toString(CryptoJS.enc.Utf8);
}

// Rail Fence Cipher
function encryptRailFence(text: string, rails: number = 3): string {
  if (rails <= 1) return text;
  
  const fence: string[][] = Array.from({ length: rails }, () => []);
  let rail = 0;
  let direction = 1;

  for (const char of text) {
    fence[rail].push(char);
    rail += direction;
    if (rail === 0 || rail === rails - 1) {
      direction *= -1;
    }
  }

  return fence.flat().join('');
}

function decryptRailFence(ciphertext: string, rails: number = 3): string {
  if (rails <= 1) return ciphertext;

  const fence: (string | null)[][] = Array.from({ length: rails }, () =>
    Array(ciphertext.length).fill(null)
  );

  let rail = 0;
  let direction = 1;

  // Mark the positions
  for (let i = 0; i < ciphertext.length; i++) {
    fence[rail][i] = '*';
    rail += direction;
    if (rail === 0 || rail === rails - 1) {
      direction *= -1;
    }
  }

  // Fill the fence
  let index = 0;
  for (let r = 0; r < rails; r++) {
    for (let c = 0; c < ciphertext.length; c++) {
      if (fence[r][c] === '*') {
        fence[r][c] = ciphertext[index++];
      }
    }
  }

  // Read the fence
  rail = 0;
  direction = 1;
  const result: string[] = [];

  for (let i = 0; i < ciphertext.length; i++) {
    result.push(fence[rail][i] as string);
    rail += direction;
    if (rail === 0 || rail === rails - 1) {
      direction *= -1;
    }
  }

  return result.join('');
}

// Reverse cipher
function reverseText(text: string): string {
  return text.split('').reverse().join('');
}

// Main encryption function
export function encryptWithAlgorithm(
  text: string,
  algorithm: AlgorithmType,
  key?: string
): string {
  try {
    switch (algorithm) {
      case 'base64':
        return encodeBase64(text);
      case 'aes':
        if (!key) throw new Error('Key required for AES encryption');
        return encryptAES(text, key);
      case 'des':
        if (!key) throw new Error('Key required for DES encryption');
        return encryptDES(text, key);
      case 'tripledes':
        if (!key) throw new Error('Key required for 3DES encryption');
        return encryptTripleDES(text, key);
      case 'railfence':
        return encryptRailFence(text, 3);
      case 'reverse':
        return reverseText(text);
      default:
        throw new Error('Unknown algorithm');
    }
  } catch (error) {
    throw new Error(`Encryption failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Main decryption function
export function decryptWithAlgorithm(
  ciphertext: string,
  algorithm: AlgorithmType,
  key?: string
): string {
  try {
    switch (algorithm) {
      case 'base64':
        return decodeBase64(ciphertext);
      case 'aes':
        if (!key) throw new Error('Key required for AES decryption');
        return decryptAES(ciphertext, key);
      case 'des':
        if (!key) throw new Error('Key required for DES decryption');
        return decryptDES(ciphertext, key);
      case 'tripledes':
        if (!key) throw new Error('Key required for 3DES decryption');
        return decryptTripleDES(ciphertext, key);
      case 'railfence':
        return decryptRailFence(ciphertext, 3);
      case 'reverse':
        return reverseText(ciphertext);
      default:
        throw new Error('Unknown algorithm');
    }
  } catch (error) {
    throw new Error(`Decryption failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Generate a random key
export function generateKey(length: number = 32): string {
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}
