import type { SecretStore } from '@transfer/wallet'

// Web is only a UI preview: browsers have no safe place for keys, so the wallet
// lives in memory and is gone on reload.
const memory = new Map<string, string>()

export const secretStore: SecretStore = {
  get: async (key) => memory.get(key) ?? null,
  set: async (key, value) => void memory.set(key, value),
  delete: async (key) => void memory.delete(key)
}
