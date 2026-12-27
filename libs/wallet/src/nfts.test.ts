import assert from 'node:assert/strict'
import { type TestContext, test } from 'node:test'

import type { PublicClient } from 'viem'

import {
  NftIndexUnavailableError,
  type NftId,
  listNfts,
  loadNftMetadata,
  networks
} from './index'

const owner = '0x70997970C51812dc3A010C7d01b50e0d17dc79C8'
const contract = '0x5FbDB2315678afecb367f032d93F642f64180aa3'
const ticket: NftId = { standard: 'ERC-721', contract, tokenId: 1n }

function mockFetch(t: TestContext, body: unknown, status = 200) {
  const mock = t.mock.method(
    globalThis,
    'fetch',
    async () => new Response(JSON.stringify(body), { status })
  )
  return () => String(mock.mock.calls[0]?.arguments[0])
}

const readerFor = (uri: string) =>
  ({ readContract: async () => uri }) as unknown as PublicClient

const inline = (metadata: unknown) =>
  `data:application/json,${encodeURIComponent(JSON.stringify(metadata))}`

test('lists NFTs and returns a cursor that fetches the next page', async (t) => {
  const token = { address_hash: contract.toLowerCase(), name: 'Tickets' }
  mockFetch(t, {
    items: [
      { id: '7', token_type: 'ERC-721', value: null, token },
      { id: '8', token_type: 'ERC-1155', value: '3', token },
      { id: '9', token_type: 'ERC-404', value: '1', token }
    ],
    next_page_params: { token_id: '8', token_type: 'ERC-1155' }
  })
  const page = await listNfts(networks.baseSepolia, owner)
  const shared = { contract, collection: 'Tickets' }
  assert.deepEqual(page.nfts, [
    { ...shared, standard: 'ERC-721', tokenId: 7n, amount: 1n },
    { ...shared, standard: 'ERC-1155', tokenId: 8n, amount: 3n }
  ])

  t.mock.restoreAll()
  const requested = mockFetch(t, { items: [], next_page_params: null })
  const last = await listNfts(networks.baseSepolia, owner, page.next)
  assert.equal(new URL(requested()).searchParams.get('token_id'), '8')
  assert.equal(last.next, null)
})

test('an unknown address has no NFTs, but a failure is not an empty wallet', async (t) => {
  mockFetch(t, {}, 404)
  assert.deepEqual(await listNfts(networks.baseSepolia, owner), {
    nfts: [],
    next: null
  })
  t.mock.restoreAll()
  mockFetch(t, {}, 500)
  await assert.rejects(
    listNfts(networks.baseSepolia, owner),
    NftIndexUnavailableError
  )
  await assert.rejects(
    listNfts(networks.polygonAmoy, owner),
    NftIndexUnavailableError
  )
})

test('reads inline metadata and resolves an ipfs image', async () => {
  const uri = inline({ name: 'Pista #1', image: 'ipfs://cid/1.png' })
  assert.deepEqual(await loadNftMetadata(readerFor(uri), ticket), {
    name: 'Pista #1',
    description: null,
    imageUrl: 'https://ipfs.filebase.io/ipfs/cid/1.png'
  })
})

test('reads base64 and unescaped inline metadata', async () => {
  const json = JSON.stringify({ name: 'São João 100%' })
  for (const uri of [
    `data:application/json;base64,${Buffer.from(json).toString('base64')}`,
    `data:application/json;utf8,${json}`
  ]) {
    const { name } = await loadNftMetadata(readerFor(uri), ticket)
    assert.equal(name, 'São João 100%')
  }
})

test('fills the ERC-1155 id template', async (t) => {
  const requested = mockFetch(t, { name: 'VIP' })
  await loadNftMetadata(readerFor('https://example.com/{id}.json'), {
    ...ticket,
    standard: 'ERC-1155',
    tokenId: 255n
  })
  assert.equal(
    requested(),
    `https://example.com/${'ff'.padStart(64, '0')}.json`
  )
})

test('drops unsafe image and metadata addresses', async () => {
  for (const image of [
    'http://example.com/a.png',
    'javascript:alert(1)',
    'file:///etc/passwd',
    'data:text/html,x',
    42
  ]) {
    const metadata = await loadNftMetadata(readerFor(inline({ image })), ticket)
    assert.equal(metadata.imageUrl, null)
  }
  const local = await loadNftMetadata(readerFor('http://192.0.2.1/x'), ticket)
  assert.equal(local.name, null)
})
