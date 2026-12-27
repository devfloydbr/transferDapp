import { createNetworkClient, networks } from '@transfer/wallet'

// The network is still an open decision; Base Sepolia is the testnet with NFT listing.
export const network = networks.baseSepolia
export const client = createNetworkClient(network)
