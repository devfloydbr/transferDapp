import { setTimeout as sleep } from 'node:timers/promises'
import { verifyContract } from '@nomicfoundation/hardhat-verify/verify'
import hre, { network } from 'hardhat'
import { formatEther, getAddress } from 'viem'

import { assertTestnet, runLifecycle } from './lifecycle.ts'

// Rounded up.
const DEPLOY_GAS = 3_400_000n
const STEPS_GAS = 850_000n

const deployed = process.env.CONTRACT_ADDRESS
  ? getAddress(process.env.CONTRACT_ADDRESS)
  : undefined

const connection = await network.create({ chainType: 'op' })
const { viem } = connection
const client = await viem.getPublicClient()
const chainId = await client.getChainId()
assertTestnet(chainId)

const isLocal = chainId === 31_337
const explorer = isLocal
  ? (process.env.CHAIN_EXPLORER_URL ?? 'http://127.0.0.1:5100')
  : 'https://celo-sepolia.blockscout.com'

const waitUntil = async (timestamp: bigint) => {
  if (isLocal) {
    const test = await viem.getTestClient()
    await test.setNextBlockTimestamp({ timestamp })
    await test.mine({ blocks: 1 })
    return
  }
  console.log('Esperando o evento de teste terminar…')
  // The margin covers the nodes that lag behind.
  const target = timestamp + 15n
  while ((await client.getBlock()).timestamp < target) await sleep(5_000)
}

const [deployer] = await viem.getWalletClients()

// Without funds viem falls back to a method that the public node blocks, and that error hides the real cause.
const balance = await client.getBalance({ address: deployer.account.address })
const needed =
  ((STEPS_GAS + (deployed ? 0n : DEPLOY_GAS)) *
    (await client.getGasPrice()) *
    3n) /
  2n
if (balance < needed) {
  console.error(
    `Falta CELO de teste em ${deployer.account.address}: tem ${formatEther(balance)}, precisa de ${formatEther(needed)}.`
  )
  console.error('Peça em https://faucet.celo.org/celo-sepolia e rode de novo.')
  process.exit(1)
}

if (!isLocal) console.log('Rodando o ciclo do ingresso; leva uns 4 minutos…')
const { contract, steps } = await runLifecycle(connection, {
  duration: isLocal ? 3_600 : 180,
  waitUntil,
  settle: isLocal ? undefined : () => sleep(6_000),
  deployed
})

console.log(`\nContrato: ${explorer}/address/${contract.address}\n`)
for (const { name, hash, gas } of steps) {
  console.log(
    `${name.padEnd(22)} ${String(gas).padStart(7)} gas  ${explorer}/tx/${hash}`
  )
}
if (!isLocal) {
  const constructorArgs = [deployer.account.address]
  await verifyContract(
    { address: contract.address, constructorArgs, provider: 'blockscout' },
    hre
  )
}
