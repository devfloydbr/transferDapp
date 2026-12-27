import type { SecretStore } from '@transfer/wallet'
import * as SecureStore from 'expo-secure-store'

// Never leaves this device: not synced to iCloud nor restored elsewhere.
const options: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY
}

export const secretStore: SecretStore = {
  get: (key) => SecureStore.getItemAsync(key, options),
  set: (key, value) => SecureStore.setItemAsync(key, value, options),
  delete: (key) => SecureStore.deleteItemAsync(key, options)
}
