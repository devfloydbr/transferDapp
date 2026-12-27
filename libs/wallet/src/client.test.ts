import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  type Hex,
  custom,
  decodeFunctionData,
  encodeFunctionResult,
  erc20Abi,
  erc721Abi,
  multicall3Abi,
  parseAbi,
  parseTransaction,
  recoverTransactionAddress,
  toHex
} from 'viem'

import { accountFromMnemonic, createNetworkClient, networks } from './index'

const account = accountFromMnemonic(
  'test test test test test test test test test test test junk'
)
const to = '0x70997970C51812dc3A010C7d01b50e0d17dc79C8'
const contract = '0x5FbDB2315678afecb367f032d93F642f64180aa3'

function setup() {
  const sent: Hex[] = []
  const answers: Record<string, unknown> = {
    eth_chainId: '0x14a34',
    eth_getTransactionCount: '0x7',
    eth_estimateGas: '0x5208',
    eth_gasPrice: '0x3b9aca00',
    eth_maxPriorityFeePerGas: '0x1',
    // Reads are batched, so the balance arrives inside a Multicall3 answer.
    eth_call: encodeFunctionResult({
      abi: multicall3Abi,
      functionName: 'aggregate3',
      result: [{ success: true, returnData: toHex(10n ** 18n, { size: 32 }) }]
    }),
    eth_getBlockByNumber: {
      number: '0x1',
      baseFeePerGas: '0x1',
      timestamp: '0x1',
      transactions: []
    }
  }
  const transport = custom({
    async request({ method, params }: { method: string; params?: unknown }) {
      if (method === 'eth_sendRawTransaction') {
        sent.push((params as [Hex])[0])
        return `0x${'ab'.repeat(32)}`
      }
      if (method in answers) return answers[method]
      throw new Error(`unexpected ${method}`)
    }
  })
  const client = createNetworkClient(networks.baseSepolia, transport)
  return {
    client,
    async sentTransaction() {
      assert.equal(sent.length, 1)
      const serialized = sent[0] as `0x02${string}`
      assert.equal(
        await recoverTransactionAddress({ serializedTransaction: serialized }),
        account.address
      )
      const transaction = parseTransaction(serialized)
      assert.equal(transaction.chainId, 84532)
      return transaction
    }
  }
}

test('reads the native balance in the smallest unit', async () => {
  assert.deepEqual(await setup().client.getNativeBalance(to), {
    symbol: 'ETH',
    decimals: 18,
    amount: 10n ** 18n
  })
})

test('signs a native transfer for the right network', async () => {
  const { client, sentTransaction } = setup()
  await client.sendNative(account, to, 5n)
  const transaction = await sentTransaction()
  assert.equal(transaction.to, to.toLowerCase())
  assert.equal(transaction.value, 5n)
})

test('signs a token transfer', async () => {
  const { client, sentTransaction } = setup()
  await client.sendToken(account, contract, to, 1_500_000n)
  const { to: target, data = '0x' } = await sentTransaction()
  assert.equal(target, contract.toLowerCase())
  const call = decodeFunctionData({ abi: erc20Abi, data })
  assert.equal(call.functionName, 'transfer')
  assert.deepEqual(call.args, [to, 1_500_000n])
})

test('signs an ERC-721 transfer', async () => {
  const { client, sentTransaction } = setup()
  await client.sendNft(
    account,
    { standard: 'ERC-721', contract, tokenId: 42n },
    to
  )
  const { data = '0x' } = await sentTransaction()
  const call = decodeFunctionData({ abi: erc721Abi, data })
  assert.equal(call.functionName, 'safeTransferFrom')
  assert.deepEqual(call.args, [account.address, to, 42n])
})

test('signs an ERC-1155 transfer of a single unit', async () => {
  const { client, sentTransaction } = setup()
  await client.sendNft(
    account,
    { standard: 'ERC-1155', contract, tokenId: 9n },
    to
  )
  const { data = '0x' } = await sentTransaction()
  const call = decodeFunctionData({
    abi: parseAbi([
      'function safeTransferFrom(address,address,uint256,uint256,bytes)'
    ]),
    data
  })
  assert.deepEqual(call.args, [account.address, to, 9n, 1n, '0x'])
})
