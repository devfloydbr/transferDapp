import { Text, View } from 'react-native'

import { LogoSymbol } from './Logo'
import { Perforation } from './Ticket'

export interface TicketCardProps {
  name: string
  /** Lote e número, como "Lote 1, nº 37 de 200". */
  batch: string
  /** Estado no canhoto, como "Ativo". */
  status: string
  tone?: 'default' | 'danger'
  /** Já passou na portaria: o canhoto aparece solto. */
  used?: boolean
}

/** Ingresso pequeno, para a galeria. O `Ticket` é o da entrada, com QR code. */
export function TicketCard({
  name,
  batch,
  status,
  tone = 'default',
  used = false
}: TicketCardProps) {
  return (
    <View
      accessible
      accessibilityLabel={`Ingresso: ${name}, ${batch}, ${status}`}
    >
      <View className="aspect-square justify-between rounded-t-md bg-ink p-3">
        <LogoSymbol height={28} tone="light" />
        <View className="gap-1">
          <Text numberOfLines={3} className="font-display text-lg text-surface">
            {name}
          </Text>
          <Text numberOfLines={2} className="font-sans text-xs text-sage">
            {batch}
          </Text>
        </View>
      </View>
      <View
        className="rounded-b-md bg-surface"
        style={
          used && {
            transform: [{ translateY: 6 }, { rotate: '-4deg' }],
            transformOrigin: 'top right'
          }
        }
      >
        <Perforation holes={12} />
        <Text
          numberOfLines={1}
          className={`px-3 pb-3 pt-2 font-medium text-sm ${tone === 'danger' ? 'text-danger' : 'text-title'}`}
        >
          {status}
        </Text>
      </View>
    </View>
  )
}
