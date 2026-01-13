// src/polyfill-crypto.ts
import * as crypto from 'crypto';

// Polyfill global.crypto if not defined
if (!(global as any).crypto) {
  (global as any).crypto = crypto;
}
