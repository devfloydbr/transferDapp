import { createNetworkClient, networks } from '@transfer/wallet'

// AD-011: Celo, testnet only.
export const network = networks.celoSepolia
export const client = createNetworkClient(network)
