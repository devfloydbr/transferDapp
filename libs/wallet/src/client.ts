import {
  type Account,
  type Address,
  type Hash,
  type Transport,
  createPublicClient,
  createWalletClient,
  erc20Abi,
  erc721Abi,
  http,
  parseAbi
} from 'viem'

import type { WalletNetwork } from './networks'
import type { NftId } from './nfts'

const erc1155Abi = parseAbi([
  'function safeTransferFrom(address from, address to, uint256 id, uint256 value, bytes data)'
])

export interface TokenBalance {
  symbol: string
  decimals: number
  /** Smallest unit. Format with viem's `formatUnits`; never use floats. */
  amount: bigint
}

export function createNetworkClient(
  network: WalletNetwork,
  transport: Transport = http(network.rpcUrl)
) {
  const { chain } = network
  // One request for a screenful of NFT reads; public RPCs block bursts (429).
  const reader = createPublicClient({
    chain,
    transport,
    batch: { multicall: true }
  })
  const writer = createWalletClient({ chain, transport })

  return {
    reader,

    async getNativeBalance(owner: Address): Promise<TokenBalance> {
      const { symbol, decimals } = chain.nativeCurrency
      const amount = await reader.getBalance({ address: owner })
      return { symbol, decimals, amount }
    },

    async getTokenBalance(
      token: Address,
      owner: Address
    ): Promise<TokenBalance> {
      const contract = { address: token, abi: erc20Abi } as const
      const [symbol, decimals, amount] = await Promise.all([
        reader.readContract({ ...contract, functionName: 'symbol' }),
        reader.readContract({ ...contract, functionName: 'decimals' }),
        reader.readContract({
          ...contract,
          functionName: 'balanceOf',
          args: [owner]
        })
      ])
      return { symbol, decimals, amount }
    },

    sendNative(account: Account, to: Address, amount: bigint): Promise<Hash> {
      return writer.sendTransaction({ account, to, value: amount })
    },

    sendToken(
      account: Account,
      token: Address,
      to: Address,
      amount: bigint
    ): Promise<Hash> {
      return writer.writeContract({
        account,
        address: token,
        abi: erc20Abi,
        functionName: 'transfer',
        args: [to, amount]
      })
    },

    sendNft(account: Account, nft: NftId, to: Address): Promise<Hash> {
      if (nft.standard === 'ERC-1155') {
        return writer.writeContract({
          account,
          address: nft.contract,
          abi: erc1155Abi,
          functionName: 'safeTransferFrom',
          args: [account.address, to, nft.tokenId, 1n, '0x']
        })
      }
      return writer.writeContract({
        account,
        address: nft.contract,
        abi: erc721Abi,
        functionName: 'safeTransferFrom',
        args: [account.address, to, nft.tokenId]
      })
    }
  }
}

export type NetworkClient = ReturnType<typeof createNetworkClient>
