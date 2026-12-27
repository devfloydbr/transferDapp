import { type Nft, type TicketStatus, loadTicket } from '@transfer/wallet'
import { useQuery } from '@tanstack/react-query'
import { TicketCard } from '@transfer/ui-native'
import { View } from 'react-native'

import { client, network } from '../wallet/config'

const labels: Record<TicketStatus, string> = {
  active: 'Ativo',
  listed: 'Anunciado',
  used: 'Usado',
  souvenir: 'Lembrança',
  cancelled: 'Cancelado'
}

export function TicketNftCard({ nft }: { nft: Nft }) {
  const { data, isError } = useQuery({
    queryKey: ['ticket', network.chain.id, nft.contract, String(nft.tokenId)],
    queryFn: () => loadTicket(client.reader, nft)
  })
  // An old status could show a used or cancelled ticket as valid.
  const status = isError
    ? 'Estado indisponível'
    : data
      ? labels[data.status]
      : 'Carregando…'
  return (
    <View className="w-[48%]">
      <TicketCard
        name={data?.eventName ?? 'Ingresso'}
        batch={data?.batch ?? `Código ${nft.tokenId}`}
        status={status}
        tone={data?.status === 'cancelled' && !isError ? 'danger' : 'default'}
        used={data?.status === 'used' && !isError}
      />
    </View>
  )
}
