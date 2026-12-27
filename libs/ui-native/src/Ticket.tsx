import { type ReactNode, useEffect } from 'react'
import { Text, View } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from 'react-native-reanimated'

import { timing } from './motion'

export interface TicketProps {
  name: string
  /** Lote e número, como "Lote 1, nº 37 de 200". */
  batch: string
  sector: string
  hint: string
  /** Imagem do evento, na parte que a pessoa guarda. */
  cover?: ReactNode
  /** QR code da entrada, no canhoto. */
  code: ReactNode
  /** Passou na portaria: o canhoto se destaca. */
  used?: boolean
}

export function Ticket({
  name,
  batch,
  sector,
  hint,
  cover,
  code,
  used = false
}: TicketProps) {
  const torn = useSharedValue(used ? 1 : 0)

  useEffect(() => {
    torn.set(withTiming(used ? 1 : 0, timing('slow', 'snap')))
  }, [used, torn])

  const stubStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: 14 * torn.get() },
      { rotate: `${-4 * torn.get()}deg` }
    ]
  }))

  return (
    <View>
      <View className="overflow-hidden rounded-t-md bg-ink">
        {cover}
        <View className="gap-1 px-5 py-4">
          <Text className="font-display text-2xl text-surface">{name}</Text>
          <Text className="font-sans text-sm text-sage">{batch}</Text>
        </View>
      </View>
      <Animated.View style={[{ transformOrigin: 'top right' }, stubStyle]}>
        <View className="rounded-b-md bg-surface">
          <Perforation />
          <View className="flex-row items-center gap-4 px-5 pb-5 pt-3">
            {code}
            <View className="flex-1 gap-0.5">
              <Text className="font-medium text-lg text-title">{sector}</Text>
              <Text className="font-sans text-sm text-body">
                {used ? 'Entrada feita. O canhoto é seu.' : hint}
              </Text>
            </View>
          </View>
        </View>
      </Animated.View>
    </View>
  )
}

/** Os furos têm a cor de fundo do app: use o ingresso sobre `bg-background`. */
export function Perforation({ holes = 22 }: { holes?: number }) {
  return (
    <View className="-mt-1 flex-row justify-between overflow-hidden px-1">
      {Array.from({ length: holes }, (_, index) => (
        <View key={index} className="h-2 w-2 rounded-full bg-background" />
      ))}
    </View>
  )
}
