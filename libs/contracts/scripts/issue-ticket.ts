import { setTimeout as sleep } from 'node:timers/promises'
import { network } from 'hardhat'
import { getAddress } from 'viem'

import { issueTicket } from './ticket.ts'

const { CONTRACT_ADDRESS, TICKET_TO, EVENT_NAME } = process.env
if (!CONTRACT_ADDRESS || !TICKET_TO) {
  console.error('Informe CONTRACT_ADDRESS (contrato) e TICKET_TO (carteira).')
  process.exit(1)
}

console.log('Emitindo o ingresso; leva uns 30 segundos…')
const { ticketId, hash } = await issueTicket(
  await network.create({ chainType: 'op' }),
  {
    address: getAddress(CONTRACT_ADDRESS),
    to: getAddress(TICKET_TO),
    eventName: EVENT_NAME ?? 'Festa de teste',
    settle: () => sleep(6_000)
  }
)
console.log(`Ingresso nº ${ticketId} emitido para ${TICKET_TO}`)
console.log(`Transação: ${hash}`)
