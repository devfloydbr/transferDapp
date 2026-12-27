import type { ContractReturnType } from '@nomicfoundation/hardhat-viem/types'
import type { NetworkConnection } from 'hardhat/types/network'
import { type Address, type Hex, parseEventLogs, toHex } from 'viem'
import { generatePrivateKey, privateKeyToAccount } from 'viem/accounts'

const PRICE_CENTS = 10_000n
const TESTNETS = [31_337, 11_142_220]

export interface Step {
  name: string
  hash: Hex
  gas: bigint
}

interface Options {
  /** Seconds until the event ends. */
  duration: number
  /** Resolves once the chain's clock has passed `timestamp`. */
  waitUntil(timestamp: bigint): Promise<void>
  /** Runs after each transaction. A public node is many machines, and some lag behind the one that answered. */
  settle?(): Promise<void>
  /** Continues with a contract that the same wallet already deployed. */
  deployed?: Address
}

/** Refuses to send anything outside the local chain and Celo Sepolia. */
export function assertTestnet(chainId: number): void {
  if (!TESTNETS.includes(chainId)) {
    throw new Error(
      `Rede ${chainId} recusada: use a rede local ou a Celo Sepolia.`
    )
  }
}

/**
 * Issues, resells, checks in and moves a souvenir. The deployer plays every role and also the buyer, so only one
 * wallet needs CELO. The seller is a throwaway key that only signs, as a person using the app would.
 */
export async function runLifecycle(
  { viem }: Pick<NetworkConnection<'op'>, 'viem'>,
  { duration, waitUntil, settle, deployed }: Options
): Promise<{ contract: ContractReturnType<'TransferTicket'>; steps: Step[] }> {
  const client = await viem.getPublicClient()
  const chainId = await client.getChainId()
  assertTestnet(chainId)

  const [deployer] = await viem.getWalletClients()
  const buyer = deployer.account.address
  const seller = privateKeyToAccount(generatePrivateKey())
  const steps: Step[] = []
  const contract = deployed
    ? await viem.getContractAt('TransferTicket', deployed)
    : await viem.deployContract('TransferTicket', [buyer])
  if (!deployed) {
    console.log(`Contrato publicado: ${contract.address}`)
    await settle?.()
  }

  const send = async (name: string, transaction: Promise<Hex>) => {
    const hash = await transaction
    const receipt = await client.waitForTransactionReceipt({ hash })
    if (receipt.status !== 'success') throw new Error(`${name} falhou: ${hash}`)
    steps.push({ name, hash, gas: receipt.gasUsed })
    await settle?.()
    return parseEventLogs({ abi: contract.abi, logs: receipt.logs })
  }

  await send(
    'Papel de operador',
    contract.write.grantRole([await contract.read.OPERATOR_ROLE(), buyer])
  )
  await send(
    'Papel de portaria',
    contract.write.grantRole([await contract.read.GATE_ROLE(), buyer])
  )

  const { timestamp } = await client.getBlock()
  const endsAt = timestamp + BigInt(duration)
  const created = await send(
    'Evento',
    contract.write.createEvent(['Evento de teste', endsAt])
  )
  const { eventId } = created.find(
    (log) => log.eventName === 'EventCreated'
  )!.args
  const lotLogs = await send(
    'Lote',
    contract.write.createLot([eventId, 10, PRICE_CENTS])
  )
  const { lotId } = lotLogs.find((log) => log.eventName === 'LotCreated')!.args
  const orderId = toHex(crypto.getRandomValues(new Uint8Array(32)))
  const issued = await send(
    'Emissão',
    contract.write.issue([lotId, seller.address, orderId])
  )
  const ticketId = issued.find((log) => log.eventName === 'TicketIssued')!.args
    .ticketId

  const { 4: nonce } = await contract.read.tickets([ticketId])
  const signature = await seller.signTypedData({
    domain: {
      name: 'Transfer Ticket',
      version: '1',
      chainId,
      verifyingContract: contract.address
    },
    types: {
      Listing: [
        { name: 'ticketId', type: 'uint256' },
        { name: 'priceCents', type: 'uint64' },
        { name: 'nonce', type: 'uint256' },
        { name: 'listedUntil', type: 'uint64' }
      ]
    },
    primaryType: 'Listing',
    message: { ticketId, priceCents: PRICE_CENTS, nonce, listedUntil: endsAt }
  })
  await send(
    'Anúncio',
    contract.write.list([ticketId, PRICE_CENTS, endsAt, signature])
  )
  // This is where the real flow waits for the Pix.
  await send('Venda', contract.write.confirmSale([ticketId, buyer]))
  await send('Entrada', contract.write.checkIn([ticketId]))
  await waitUntil(endsAt)
  await send(
    'Lembrança transferida',
    contract.write.transferFrom([buyer, seller.address, ticketId])
  )
  return { contract, steps }
}
