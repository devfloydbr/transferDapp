import type { Address, Chain } from 'viem'
import { baseSepolia, celoSepolia, polygonAmoy } from 'viem/chains'

export interface WalletNetwork {
  chain: Chain
  rpcUrl: string
  /** Blockscout API used to list NFTs; absent where no public instance exists. */
  nftIndexUrl?: string
  /** Our `TransferTicket` contract on this network. */
  ticketContract?: Address
}

// Testnets only: adding a mainnet is a product decision, not a config tweak.
export const networks = {
  celoSepolia: {
    chain: celoSepolia,
    rpcUrl: 'https://forno.celo-sepolia.celo-testnet.org',
    nftIndexUrl: 'https://celo-sepolia.blockscout.com/api/v2',
    ticketContract: '0x23ae3e6d24f2a3c02e5436f23328e0c05b2c5fdc'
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
