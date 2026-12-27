import hardhatToolboxViem from '@nomicfoundation/hardhat-toolbox-viem'
import { configVariable, defineConfig } from 'hardhat/config'

const solc = {
  version: '0.8.39',
  settings: { evmVersion: 'cancun', optimizer: { enabled: true, runs: 200 } }
}

// Testnets only: adding a mainnet is a product decision, not a config tweak.
export default defineConfig({
  plugins: [hardhatToolboxViem],
  solidity: { profiles: { default: solc, production: solc } },
  // Hardhat does not know Celo Sepolia: this is what lets it verify the source code there.
  chainDescriptors: {
    11_142_220: {
      name: 'Celo Sepolia',
      chainType: 'op',
      blockExplorers: {
        blockscout: {
          name: 'Blockscout',
          url: 'https://celo-sepolia.blockscout.com',
          apiUrl: 'https://celo-sepolia.blockscout.com/api'
        }
      }
    }
  },
  networks: {
    local: {
      type: 'http',
      chainType: 'op',
      url: process.env.CHAIN_RPC_URL ?? 'http://127.0.0.1:8545'
    },
    celoSepolia: {
      type: 'http',
      chainType: 'op',
      chainId: 11_142_220,
      url: 'https://forno.celo-sepolia.celo-testnet.org',
      accounts: [configVariable('CELO_SEPOLIA_PRIVATE_KEY')]
    }
  }
})
