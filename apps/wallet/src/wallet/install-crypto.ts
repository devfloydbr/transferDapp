import { getRandomValues } from 'expo-crypto'

// Hermes has no Web Crypto; the wallet needs the system's secure random source.
if (typeof globalThis.crypto?.getRandomValues !== 'function') {
  Object.defineProperty(globalThis, 'crypto', {
    value: { ...globalThis.crypto, getRandomValues },
    configurable: true
  })
}
