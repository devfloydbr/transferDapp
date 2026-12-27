import { generateMnemonic, validateMnemonic } from '@scure/bip39'
import { wordlist } from '@scure/bip39/wordlists/english.js'
import { type HDAccount, mnemonicToAccount } from 'viem/accounts'

export class InvalidMnemonicError extends Error {
  constructor() {
    super('Invalid recovery phrase')
    this.name = 'InvalidMnemonicError'
  }
}

/** 12 words. Throws when the runtime has no secure random source. */
export function createMnemonic(): string {
  return generateMnemonic(wordlist)
}

export function normalizeMnemonic(input: string): string {
  const mnemonic = input.trim().toLowerCase().split(/\s+/).join(' ')
  if (!validateMnemonic(mnemonic, wordlist)) throw new InvalidMnemonicError()
  return mnemonic
}

/** Standard Ethereum path (m/44'/60'/0'/0/0), the same address as MetaMask. */
export function accountFromMnemonic(mnemonic: string): HDAccount {
  return mnemonicToAccount(normalizeMnemonic(mnemonic))
}
