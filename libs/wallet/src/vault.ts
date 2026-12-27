import type { Address } from 'viem'
import type { HDAccount } from 'viem/accounts'

import {
  accountFromMnemonic,
  createMnemonic,
  normalizeMnemonic
} from './account'

/** Device secure storage. The app provides it (expo-secure-store). */
export interface SecretStore {
  get(key: string): Promise<string | null>
  set(key: string, value: string): Promise<void>
  delete(key: string): Promise<void>
}

export class WalletAlreadyExistsError extends Error {
  constructor() {
    super('This device already has a wallet')
    this.name = 'WalletAlreadyExistsError'
  }
}

const MNEMONIC_KEY = 'transfer.wallet.mnemonic'
const ADDRESS_KEY = 'transfer.wallet.address'

export class WalletVault {
  constructor(private readonly store: SecretStore) {}

  create(): Promise<HDAccount> {
    return this.save(createMnemonic())
  }

  import(mnemonic: string): Promise<HDAccount> {
    return this.save(mnemonic)
  }

  /** Opens the wallet for viewing without touching the key. */
  async getAddress(): Promise<Address | null> {
    const address = await this.store.get(ADDRESS_KEY)
    if (address !== null) return address as Address
    const account = await this.load()
    if (account) await this.store.set(ADDRESS_KEY, account.address)
    return account?.address ?? null
  }

  /** Full account, able to sign. Load it only when about to sign. */
  async load(): Promise<HDAccount | null> {
    const mnemonic = await this.store.get(MNEMONIC_KEY)
    return mnemonic === null ? null : accountFromMnemonic(mnemonic)
  }

  /** Only for the backup screen. Never log or send the result anywhere. */
  revealMnemonic(): Promise<string | null> {
    return this.store.get(MNEMONIC_KEY)
  }

  /** Irreversible without the recovery phrase. */
  async remove(): Promise<void> {
    await this.store.delete(ADDRESS_KEY)
    await this.store.delete(MNEMONIC_KEY)
  }

  // Overwriting would destroy the only copy of the previous wallet's key.
  private async save(input: string): Promise<HDAccount> {
    const mnemonic = normalizeMnemonic(input)
    if ((await this.store.get(MNEMONIC_KEY)) !== null) {
      throw new WalletAlreadyExistsError()
    }
    const account = accountFromMnemonic(mnemonic)
    await this.store.set(MNEMONIC_KEY, mnemonic)
    await this.store.set(ADDRESS_KEY, account.address)
    return account
  }
}
