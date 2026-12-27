import assert from 'node:assert/strict'
import { test } from 'node:test'

import type { PublicClient } from 'viem'

import { isTicket, loadTicket, networks } from './index'

const contract = networks.celoSepolia.ticketContract
const nft = { standard: 'ERC-721', contract, tokenId: 2n } as const

const readerFor = (name: string, status: number) =>
  ({
    readContract: async ({ functionName }: { functionName: string }) =>
      functionName === 'statusOf'
        ? status
        : `data:application/json,${encodeURIComponent(JSON.stringify({ name }))}`
  }) as unknown as PublicClient

test('reads event, batch and status, even with commas in the event name', async () => {
  const name = 'Samba, choro e Lote 9, Lote 1, nº 37 de 200'
  assert.deepEqual(await loadTicket(readerFor(name, 0), nft), {
    eventName: 'Samba, choro e Lote 9',
    batch: 'Lote 1, nº 37 de 200',
    status: 'active'
  })
  const { status } = await loadTicket(readerFor(name, 4), nft)
  assert.equal(status, 'cancelled')
})

test('refuses a status or a title it does not know', async () => {
  await assert.rejects(
    loadTicket(readerFor('Festa, Lote 1, nº 1 de 2', 5), nft)
  )
  await assert.rejects(loadTicket(readerFor('Festa', 0), nft))
})

test('only the Transfer contract is a ticket', () => {
  const other = '0x5FbDB2315678afecb367f032d93F642f64180aa3'
  assert.equal(isTicket(networks.celoSepolia, contract), true)
  assert.equal(isTicket(networks.celoSepolia, other), false)
  assert.equal(isTicket(networks.baseSepolia, contract), false)
})
