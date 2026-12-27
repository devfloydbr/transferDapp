import assert from 'node:assert/strict'
import { test } from 'node:test'
import { network } from 'hardhat'
import { getAddress } from 'viem'

import { assertTestnet, runLifecycle } from '../scripts/lifecycle.ts'
import { issueTicket } from '../scripts/ticket.ts'

test('TKT-41: a ticket is issued, resold, used and kept as a souvenir', async () => {
  const connection = await network.create({ chainType: 'op' })
  const [deployer] = await connection.viem.getWalletClients()
  const { contract, steps } = await runLifecycle(connection, {
    duration: 3_600,
    waitUntil: async (timestamp) => {
      await connection.networkHelpers.time.increaseTo(timestamp)
    }
  })

  const buyer = getAddress(deployer.account.address)
  const [sale] = await contract.getEvents.TicketSold({}, { fromBlock: 0n })
  assert.equal(sale?.args.buyer, buyer)
  assert.equal(sale?.args.priceCents, 10_000n)
  assert.equal(
    (await contract.getEvents.TicketUsed({}, { fromBlock: 0n })).length,
    1
  )
  assert.equal(await contract.read.statusOf([1n]), 3)
  assert.equal(await contract.read.ownerOf([1n]), sale?.args.seller)
  assert.deepEqual(
    steps.slice(-5).map(({ name }) => name),
    ['Emissão', 'Anúncio', 'Venda', 'Entrada', 'Lembrança transferida']
  )
})

test('TKT-41: the cycle can continue with a contract already deployed', async () => {
  const connection = await network.create({ chainType: 'op' })
  const waitUntil = async (timestamp: bigint) => {
    await connection.networkHelpers.time.increaseTo(timestamp)
  }
  const first = await runLifecycle(connection, { duration: 3_600, waitUntil })
  const second = await runLifecycle(connection, {
    duration: 3_600,
    waitUntil,
    deployed: first.contract.address
  })
  assert.equal(second.contract.address, first.contract.address)
  assert.equal(await second.contract.read.statusOf([2n]), 3)
})

test('TKT-45: a ticket is issued to a chosen wallet', async () => {
  const connection = await network.create({ chainType: 'op' })
  const [, visitor] = await connection.viem.getWalletClients()
  const { contract } = await runLifecycle(connection, {
    duration: 3_600,
    waitUntil: async (timestamp) => {
      await connection.networkHelpers.time.increaseTo(timestamp)
    }
  })
  const to = getAddress(visitor.account.address)
  const { ticketId } = await issueTicket(connection, {
    address: contract.address,
    to,
    eventName: 'Festa de teste'
  })
  assert.equal(ticketId, 2n)
  assert.equal(await contract.read.ownerOf([ticketId]), to)
  assert.equal(await contract.read.statusOf([ticketId]), 0)
})

test('TKT-42: refuses any network but the local one and Celo Sepolia', () => {
  assert.throws(() => assertTestnet(42_220), /42220 recusada/)
  assert.throws(() => assertTestnet(1), /recusada/)
  assert.doesNotThrow(() => assertTestnet(31_337))
  assert.doesNotThrow(() => assertTestnet(11_142_220))
})
