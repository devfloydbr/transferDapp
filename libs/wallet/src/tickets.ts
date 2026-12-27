import { type Address, type PublicClient, isAddressEqual, parseAbi } from 'viem'

import type { WalletNetwork } from './networks'
import { type NftId, loadNftMetadata } from './nfts'

const ticketAbi = parseAbi([
  'function statusOf(uint256 ticketId) view returns (uint8)'
])

// Same order as the `Status` enum in TransferTicket.sol.
const statuses = ['active', 'listed', 'used', 'souvenir', 'cancelled'] as const

export type TicketStatus = (typeof statuses)[number]

export interface TicketInfo {
  eventName: string
  /** As in "Lote 1, nº 37 de 200". */
  batch: string
  status: TicketStatus
}

/** Only our own contract counts: anyone can send an NFT that claims to be a ticket. */
export function isTicket(network: WalletNetwork, contract: Address): boolean {
  return (
    network.ticketContract !== undefined &&
    isAddressEqual(network.ticketContract, contract)
  )
}

/** The status comes from the contract's own rule, never from the metadata. */
export async function loadTicket(
  reader: Pick<PublicClient, 'readContract'>,
  nft: NftId
): Promise<TicketInfo> {
  const [metadata, code] = await Promise.all([
    loadNftMetadata(reader, nft),
    reader.readContract({
      address: nft.contract,
      abi: ticketAbi,
      functionName: 'statusOf',
      args: [nft.tokenId]
    })
  ])
  const status = statuses[code]
  // The event name may have commas: what matters is the end of the title.
  const title = metadata.name?.match(/^(.*), (Lote \d+, nº \d+ de \d+)$/s)
  if (!status || !title?.[1] || !title[2]) {
    throw new Error(`Unexpected ticket ${nft.tokenId}`)
  }
  return { eventName: title[1], batch: title[2], status }
}
