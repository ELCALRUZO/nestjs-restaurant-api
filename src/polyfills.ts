import * as crypto from 'crypto';

// Polyfill for global crypto
(global as any).crypto = crypto;
