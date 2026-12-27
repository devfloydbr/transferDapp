import { spawn } from 'node:child_process'
import { setTimeout as sleep } from 'node:timers/promises'

// Everything binds to 127.0.0.1: Anvil's accounts and keys are public.
const rpcUrl = 'http://127.0.0.1:8545'
const explorerUrl = 'http://127.0.0.1:5100'
const container = 'transfer-otterscan'
const image = 'otterscan/otterscan:v2.11.0'

const explorerConfig = JSON.stringify({
  erigonURL: rpcUrl,
  assetsURLPrefix: explorerUrl,
  chainInfo: {
    name: 'Celo local',
    faucets: [],
    nativeCurrency: { name: 'Celo', symbol: 'CELO', decimals: 18 }
  }
})

const run = (command: string, args: string[]) => {
  const child = spawn(command, args, { stdio: ['ignore', 'ignore', 'pipe'] })
  let errors = ''
  child.stderr.on('data', (chunk) => (errors = (errors + chunk).slice(-2000)))
  const exit = new Promise<void>((resolve) => {
    child.once('error', (error) => {
      console.error(`${command}: ${error.message}`)
      resolve()
    })
    child.once('exit', (code) => {
      // Otterscan's nginx logs routine notices to stderr: show them only on failure.
      if (code) console.error(`${command} saiu com código ${code}\n${errors}`)
      resolve()
    })
  })
  return { child, exit }
}

const waitFor = async (name: string, isReady: () => Promise<boolean>) => {
  for (let attempt = 0; attempt < 60; attempt++) {
    if (await isReady().catch(() => false)) return
    await sleep(500)
  }
  throw new Error(`${name} não respondeu em 30 segundos`)
}

const isChainUp = async () => {
  const body = JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'eth_chainId',
    params: []
  })
  const headers = { 'content-type': 'application/json' }
  return (await fetch(rpcUrl, { method: 'POST', headers, body })).ok
}
const isExplorerUp = async () => (await fetch(explorerUrl)).ok

if (await isChainUp().catch(() => false)) {
  console.error(
    'A porta 8545 já está em uso: feche a outra blockchain local antes.'
  )
  process.exit(1)
}

const chain = run('anvil', [
  '--celo',
  '--host',
  '127.0.0.1',
  '--port',
  '8545',
  '--quiet'
])
const explorer = run('docker', [
  ...['run', '--rm', '--name', container, '--memory', '128m'],
  ...[
    '-p',
    '127.0.0.1:5100:80',
    '-e',
    `OTTERSCAN_CONFIG=${explorerConfig}`,
    image
  ]
])

const stop = async () => {
  chain.child.kill('SIGTERM')
  explorer.child.kill('SIGTERM')
  await Promise.all([chain.exit, explorer.exit])
}
const interrupted = new Promise<void>((resolve) => {
  process.once('SIGINT', resolve)
  process.once('SIGTERM', resolve)
})

try {
  await Promise.race([
    Promise.all([
      waitFor('Anvil', isChainUp),
      waitFor('Otterscan', isExplorerUp)
    ]),
    Promise.all([chain.exit, explorer.exit])
  ])
  console.log(`Blockchain local: ${rpcUrl}\nPainel:           ${explorerUrl}`)
  console.log(
    'Em outro terminal: pnpm contracts:demo. Ctrl+C encerra tudo e apaga os dados.'
  )
  await Promise.race([interrupted, chain.exit, explorer.exit])
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
} finally {
  await stop()
}
