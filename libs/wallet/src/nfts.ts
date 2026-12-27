import {
  type Address,
  type PublicClient,
  erc721Abi,
  getAddress,
  parseAbi
} from 'viem'

import type { WalletNetwork } from './networks'

export interface NftId {
  standard: 'ERC-721' | 'ERC-1155'
  contract: Address
  tokenId: bigint
}

export interface Nft extends NftId {
  collection: string | null
  amount: bigint
}

export interface NftMetadata {
  name: string | null
  description: string | null
  imageUrl: string | null
}

export interface NftPage {
  nfts: Nft[]
  /** Pass back to `listNfts` to get the next page. */
  next: string | null
}

export class NftIndexUnavailableError extends Error {
  constructor(reason: string) {
    super(`Could not list NFTs: ${reason}`)
    this.name = 'NftIndexUnavailableError'
  }
}

interface BlockscoutNftPage {
  items: {
    id: string
    token_type: string
    value: string | null
    token: { address_hash: string; name: string | null }
  }[]
  next_page_params: Record<string, string | number> | null
}

const TIMEOUT_MS = 10_000
const MAX_METADATA_CHARS = 1_000_000
// Not ipfs.io/dweb.link: they stopped serving apps (service worker only).
const IPFS_GATEWAY = 'https://ipfs.filebase.io/ipfs/'
const erc1155UriAbi = parseAbi([
  'function uri(uint256 id) view returns (string)'
])

export async function listNfts(
  network: WalletNetwork,
  owner: Address,
  cursor: string | null = null
): Promise<NftPage> {
  if (!network.nftIndexUrl) {
    throw new NftIndexUnavailableError(`no index for ${network.chain.name}`)
  }
  const query = new URLSearchParams(cursor ?? '')
  query.set('type', 'ERC-721,ERC-1155')
  const response = await fetch(
    `${network.nftIndexUrl}/addresses/${owner}/nft?${query}`,
    { signal: AbortSignal.timeout(TIMEOUT_MS) }
  )
  // Blockscout answers 404 for an address that never had any activity.
  if (response.status === 404) return { nfts: [], next: null }
  if (!response.ok) {
    throw new NftIndexUnavailableError(`HTTP ${response.status}`)
  }

  const page = (await response.json()) as BlockscoutNftPage
  return {
    nfts: page.items.flatMap(({ id, token_type, value, token }) =>
      token_type === 'ERC-721' || token_type === 'ERC-1155'
        ? [
            {
              standard: token_type,
              contract: getAddress(token.address_hash),
              tokenId: BigInt(id),
              collection: token.name,
              amount: BigInt(value ?? 1)
            }
          ]
        : []
    ),
    next: page.next_page_params ? toQuery(page.next_page_params) : null
  }
}

/**
 * Reads name and image from the contract's token URI. Anyone can send an NFT to
 * a wallet, so the content is untrusted: only https and inline images pass.
 */
export async function loadNftMetadata(
  reader: Pick<PublicClient, 'readContract'>,
  nft: NftId
): Promise<NftMetadata> {
  const uri =
    nft.standard === 'ERC-1155'
      ? await reader.readContract({
          address: nft.contract,
          abi: erc1155UriAbi,
          functionName: 'uri',
          args: [nft.tokenId]
        })
      : await reader.readContract({
          address: nft.contract,
          abi: erc721Abi,
          functionName: 'tokenURI',
          args: [nft.tokenId]
        })

  // ERC-1155 replaces {id} with the token id as 64 hex digits.
  const id = nft.tokenId.toString(16).padStart(64, '0')
  const url = resolveUrl(uri.replaceAll('{id}', id), 'application/json')
  if (!url) return { name: null, description: null, imageUrl: null }

  const body = url.startsWith('data:') ? readDataUri(url) : await download(url)
  if (body.length > MAX_METADATA_CHARS) throw new Error('NFT metadata too big')

  const json: unknown = JSON.parse(body)
  const data = (json ?? {}) as Record<string, unknown>
  const image = text(data.image) ?? text(data.image_url)
  return {
    name: text(data.name),
    description: text(data.description),
    imageUrl: image && resolveUrl(image, 'image/')
  }
}

async function download(url: string): Promise<string> {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(TIMEOUT_MS)
  })
  if (!response.ok) throw new Error(`NFT metadata: HTTP ${response.status}`)
  return response.text()
}

// Decoded here because React Native's fetch does not reliably read data: URIs.
function readDataUri(uri: string): string {
  const comma = uri.indexOf(',')
  const payload = uri.slice(comma + 1)
  if (uri.slice(0, comma).endsWith(';base64')) {
    const bytes = Uint8Array.from(atob(payload), (char) => char.charCodeAt(0))
    return new TextDecoder().decode(bytes)
  }
  try {
    return decodeURIComponent(payload)
  } catch {
    return payload // Some contracts forget to escape the JSON.
  }
}

function resolveUrl(value: string, dataType: string): string | null {
  if (value.startsWith('ipfs://')) {
    return IPFS_GATEWAY + value.slice(7).replace(/^ipfs\//, '')
  }
  if (value.startsWith('https://') || value.startsWith(`data:${dataType}`)) {
    return value
  }
  return null
}

function text(value: unknown): string | null {
  return typeof value === 'string' && value !== '' ? value : null
}

function toQuery(params: Record<string, string | number>): string {
  return new URLSearchParams(
    Object.entries(params).map(([key, value]) => [key, String(value)])
  ).toString()
}
