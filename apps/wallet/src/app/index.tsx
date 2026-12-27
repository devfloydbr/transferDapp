import { listNfts } from '@transfer/wallet'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import * as Clipboard from 'expo-clipboard'
import { router } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, FlatList, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { type Address, formatUnits } from 'viem'

import { Button } from '../ui/Button'
import { NftCard } from '../ui/NftCard'
import { useWallet } from '../wallet/WalletProvider'
import { client, network } from '../wallet/config'

export default function HomeRoute() {
  const { address } = useWallet()
  return address && <Home address={address} />
}

function Home({ address }: { address: Address }) {
  const insets = useSafeAreaInsets()
  const balance = useQuery({
    queryKey: ['balance', network.chain.id, address],
    queryFn: () => client.getNativeBalance(address)
  })
  const gallery = useInfiniteQuery({
    queryKey: ['nfts', network.chain.id, address],
    queryFn: ({ pageParam }) => listNfts(network, address, pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (page) => page.next
  })
  const nfts = gallery.data?.pages.flatMap((page) => page.nfts) ?? []

  return (
    <FlatList
      className="flex-1 bg-background"
      columnWrapperStyle={{ justifyContent: 'space-between' }}
      contentContainerStyle={{
        alignSelf: 'center',
        gap: 12,
        maxWidth: 576,
        paddingBottom: insets.bottom + 24,
        paddingHorizontal: 24,
        paddingTop: insets.top + 24,
        width: '100%'
      }}
      data={nfts}
      keyExtractor={(nft) => `${nft.contract}:${nft.tokenId}`}
      ListEmptyComponent={
        <GalleryStatus
          failed={gallery.isError}
          loading={gallery.isPending}
          onRetry={() => void gallery.refetch()}
        />
      }
      ListFooterComponent={
        gallery.isFetchingNextPage ? <ActivityIndicator /> : null
      }
      ListHeaderComponent={
        <View className="gap-6 pb-2">
          <View className="gap-5 rounded-3xl bg-primary-dark p-6">
            <View className="gap-1">
              <Text className="font-sans text-sm text-background">
                Saldo em {network.chain.name}
              </Text>
              <Text className="font-display text-3xl text-surface">
                {balance.data
                  ? `${formatBalance(balance.data.amount, balance.data.decimals)} ${balance.data.symbol}`
                  : balance.isError
                    ? 'Indisponível'
                    : '…'}
              </Text>
            </View>
            <AddressRow address={address} />
          </View>
          <Button
            title="Guardar frase de recuperação"
            variant="secondary"
            onPress={() => router.push('/backup')}
          />
          <Text className="font-display text-xl text-title">
            Seus colecionáveis
          </Text>
        </View>
      }
      numColumns={2}
      onEndReached={() => {
        if (gallery.hasNextPage && !gallery.isFetching) {
          void gallery.fetchNextPage()
        }
      }}
      onRefresh={() => {
        void balance.refetch()
        void gallery.refetch()
      }}
      refreshing={gallery.isRefetching && !gallery.isFetchingNextPage}
      renderItem={({ item }) => <NftCard nft={item} />}
    />
  )
}

function AddressRow({ address }: { address: Address }) {
  const [copied, setCopied] = useState(false)
  return (
    <View className="gap-3">
      <Text selectable className="font-sans text-xs text-background">
        {address}
      </Text>
      <Button
        title={copied ? 'Endereço copiado' : 'Copiar endereço para receber'}
        onPress={() => {
          void Clipboard.setStringAsync(address).then(setCopied)
        }}
      />
    </View>
  )
}

interface GalleryStatusProps {
  loading: boolean
  failed: boolean
  onRetry(): void
}

function GalleryStatus({ loading, failed, onRetry }: GalleryStatusProps) {
  if (loading) return <ActivityIndicator />
  if (failed) {
    return (
      <View className="gap-3">
        <Text accessibilityRole="alert" className="font-sans text-body">
          Não foi possível carregar seus colecionáveis.
        </Text>
        <Button title="Tentar de novo" onPress={onRetry} />
      </View>
    )
  }
  return (
    <Text className="font-sans text-base text-body">
      Nada por aqui ainda. Seus ingressos vão aparecer nesta tela.
    </Text>
  )
}

/** Cuts, never rounds up, so the app does not show more than there is. */
function formatBalance(amount: bigint, decimals: number): string {
  const [whole = '0', fraction = ''] = formatUnits(amount, decimals).split('.')
  const shown = fraction.slice(0, 5).replace(/0+$/, '')
  if (whole === '0' && shown === '' && amount > 0n) return '< 0,00001'
  return shown ? `${whole},${shown}` : whole
}
