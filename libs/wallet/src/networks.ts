import type { Chain } from 'viem'
import { baseSepolia, celoSepolia, polygonAmoy } from 'viem/chains'

export interface WalletNetwork {
  chain: Chain
  rpcUrl: string
  /** Blockscout API used to list NFTs; absent where no public instance exists. */
  nftIndexUrl?: string
}

// Testnets only: adding a mainnet is a product decision, not a config tweak.
export const networks = {
  celoSepolia: {
    chain: celoSepolia,
    rpcUrl: 'https://forno.celo-sepolia.celo-testnet.org',
    nftIndexUrl: 'https://celo-sepolia.blockscout.com/api/v2'
  },
  baseSepolia: {
    chain: baseSepolia,
    rpcUrl: 'https://sepolia.base.org',
    nftIndexUrl: 'https://base-sepolia.blockscout.com/api/v2'
  },
  polygonAmoy: {
    chain: polygonAmoy,
    rpcUrl: 'https://polygon-amoy-bor-rpc.publicnode.com'
  }
} satisfies Record<string, WalletNetwork>
