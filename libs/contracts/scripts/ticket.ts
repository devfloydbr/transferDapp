import type { NetworkConnection } from 'hardhat/types/network'
import { type Address, type Hex, parseEventLogs, toHex } from 'viem'

import { assertTestnet } from './lifecycle.ts'

const THIRTY_DAYS = 30n * 24n * 60n * 60n

interface Options {
  address: Address
  to: Address
  eventName: string
  /** Waits for the nodes that lag behind a public endpoint. */
  settle?(): Promise<void>
}

/** Creates an event with one lot and issues its first ticket, so a wallet has something to show. */
export async function issueTicket(
  { viem }: Pick<NetworkConnection<'op'>, 'viem'>,
  { address, to, eventName, settle }: Options
): Promise<{ ticketId: bigint; hash: Hex }> {
  const client = await viem.getPublicClient()
  assertTestnet(await client.getChainId())
  const contract = await viem.getContractAt('TransferTicket', address)

  const send = async (transaction: Promise<Hex>) => {
    const hash = await transaction
    const receipt = await client.waitForTransactionReceipt({ hash })
    if (receipt.status !== 'success') throw new Error(`Falhou: ${hash}`)
    await settle?.()
    return {
      hash,
      logs: parseEventLogs({ abi: contract.abi, logs: receipt.logs })
    }
  }

  const { timestamp } = await client.getBlock()
  const event = await send(
    contract.write.createEvent([eventName, timestamp + THIRTY_DAYS])
  )
  const { eventId } = event.logs.find(
    (log) => log.eventName === 'EventCreated'
  )!.args
  const lot = await send(contract.write.createLot([eventId, 100, 5_000n]))
  const { lotId } = lot.logs.find((log) => log.eventName === 'LotCreated')!.args
  const orderId = toHex(crypto.getRandomValues(new Uint8Array(32)))
  const issued = await send(contract.write.issue([lotId, to, orderId]))
  const { ticketId } = issued.logs.find(
    (log) => log.eventName === 'TicketIssued'
  )!.args
  return { ticketId, hash: issued.hash }
}
