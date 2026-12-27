import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  InvalidMnemonicError,
  type SecretStore,
  WalletAlreadyExistsError,
  WalletVault
} from './index'

// Public Hardhat/Anvil test phrase, with its well-known first address.
const TEST_PHRASE =
  'test test test test test test test test test test test junk'
const TEST_ADDRESS = '0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266'

function memoryStore(): SecretStore {
  const data = new Map<string, string>()
  return {
    get: async (key) => data.get(key) ?? null,
    set: async (key, value) => void data.set(key, value),
    delete: async (key) => void data.delete(key)
  }
}

test('imports a phrase to its standard address, ignoring case and spacing', async () => {
  const vault = new WalletVault(memoryStore())
  const account = await vault.import(
    `  ${TEST_PHRASE.toUpperCase().replaceAll(' ', '\n ')} `
  )
  assert.equal(account.address, TEST_ADDRESS)
})

test('a created wallet survives a reload and can be restored from its phrase', async () => {
  const store = memoryStore()
  const created = await new WalletVault(store).create()
  const phrase = await new WalletVault(store).revealMnemonic()

  assert.equal(phrase?.split(' ').length, 12)
  assert.equal((await new WalletVault(store).load())?.address, created.address)
  const restored = await new WalletVault(memoryStore()).import(phrase ?? '')
  assert.equal(restored.address, created.address)
})

test('knows the address without the key, and recovers it when missing', async () => {
  const store = memoryStore()
  const vault = new WalletVault(store)
  assert.equal(await vault.getAddress(), null)
  await vault.import(TEST_PHRASE)

  const reads: string[] = []
  const spy = {
    ...store,
    get: (key: string) => (reads.push(key), store.get(key))
  }
  assert.equal(await new WalletVault(spy).getAddress(), TEST_ADDRESS)
  assert.deepEqual(reads, ['transfer.wallet.address'])

  await store.delete('transfer.wallet.address')
  assert.equal(await vault.getAddress(), TEST_ADDRESS)
})

test('creates a different wallet each time', async () => {
  const first = await new WalletVault(memoryStore()).create()
  const second = await new WalletVault(memoryStore()).create()
  assert.notEqual(first.address, second.address)
})

test('rejects a phrase with a wrong word or checksum and stores nothing', async () => {
  const vault = new WalletVault(memoryStore())
  for (const phrase of [
    '',
    TEST_PHRASE.replace('junk', 'test'),
    TEST_PHRASE.replace('junk', 'xyz')
  ]) {
    await assert.rejects(vault.import(phrase), InvalidMnemonicError)
  }
  assert.equal(await vault.load(), null)
})

test('never overwrites an existing wallet', async () => {
  const vault = new WalletVault(memoryStore())
  await vault.import(TEST_PHRASE)
  await assert.rejects(vault.create(), WalletAlreadyExistsError)
  assert.equal((await vault.load())?.address, TEST_ADDRESS)

  await vault.remove()
  assert.equal(await vault.getAddress(), null)
  assert.equal(await vault.load(), null)
})
