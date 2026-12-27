import { type Nft, isTicket, loadNftMetadata } from '@transfer/wallet'
import { useQuery } from '@tanstack/react-query'
import { Image } from 'expo-image'
import { useState } from 'react'
import { Text, View } from 'react-native'

import { client, network } from '../wallet/config'
import { TicketNftCard } from './TicketNftCard'

export function NftCard({ nft }: { nft: Nft }) {
  return isTicket(network, nft.contract) ? (
    <TicketNftCard nft={nft} />
  ) : (
    <CollectibleCard nft={nft} />
  )
}

function CollectibleCard({ nft }: { nft: Nft }) {
  const [imageFailed, setImageFailed] = useState(false)
  const { data, isPending } = useQuery({
    queryKey: [
      'nft-metadata',
      network.chain.id,
      nft.contract,
      String(nft.tokenId)
    ],
    queryFn: () => loadNftMetadata(client.reader, nft),
    staleTime: Infinity
  })
  const collection = nft.collection ?? 'Sem nome'
  const name = data?.name ?? collection
  const showImage = data?.imageUrl && !imageFailed

  return (
    <View className="w-[48%] overflow-hidden rounded-md bg-surface">
      <View className="aspect-square items-center justify-center bg-sage">
        {showImage ? (
          <Image
            accessibilityLabel={name}
            contentFit="cover"
            onError={() => setImageFailed(true)}
            source={{ uri: data.imageUrl ?? undefined }}
            style={{ width: '100%', height: '100%' }}
            transition={150}
          />
        ) : (
          <Text className="px-3 text-center font-sans text-xs text-title">
            {isPending ? 'Carregando…' : 'Sem imagem'}
          </Text>
        )}
      </View>
      <View className="gap-0.5 p-3">
        <Text numberOfLines={1} className="font-medium text-sm text-title">
          {name}
        </Text>
        <Text numberOfLines={1} className="font-sans text-xs text-body">
          {data?.name ? collection : `Nº ${nft.tokenId}`}
          {nft.amount > 1n ? ` · ${nft.amount} unidades` : ''}
        </Text>
      </View>
    </View>
  )
}
