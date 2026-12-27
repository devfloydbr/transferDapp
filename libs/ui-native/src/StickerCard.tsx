import { type PropsWithChildren, useEffect } from 'react'
import { Text, View } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from 'react-native-reanimated'

import { timing } from './motion'

export interface StickerCardProps extends PropsWithChildren {
  title: string
  detail: string
  price?: string
  /** Chega de cima, torta, e assenta no álbum. Use só ao colar. */
  pasting?: boolean
}

/** Moldura branca de figurinha. A imagem entra como filho. */
export function StickerCard({
  title,
  detail,
  price,
  pasting = false,
  children
}: StickerCardProps) {
  // 1 = na mão da pessoa, 0 = colada.
  const lifted = useSharedValue(pasting ? 1 : 0)

  useEffect(() => {
    if (!pasting) return
    lifted.set(1)
    lifted.set(withTiming(0, timing('slow', 'snap')))
  }, [pasting, lifted])

  const frameStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: -24 * lifted.get() },
      { rotate: `${-9 * lifted.get()}deg` },
      { scale: 1 + 0.18 * lifted.get() }
    ]
  }))

  return (
    <View className="gap-2">
      <Animated.View style={frameStyle}>
        <View className="bg-surface p-1.5 pb-4">
          <View className="aspect-[4/3] items-center justify-center overflow-hidden bg-sage">
            {children}
          </View>
        </View>
      </Animated.View>
      <View>
        <Text numberOfLines={1} className="font-medium text-sm text-title">
          {title}
        </Text>
        <Text numberOfLines={1} className="font-sans text-xs text-body">
          {detail}
        </Text>
        {price && (
          <Text className="font-medium text-base text-title">{price}</Text>
        )}
      </View>
    </View>
  )
}

/** Espaço de uma figurinha que falta no álbum. */
export function StickerSlot({ label = 'Falta esta' }: { label?: string }) {
  return (
    <View className="aspect-[4/3] items-center justify-center border-2 border-dashed border-body">
      <Text className="font-sans text-sm text-body">{label}</Text>
    </View>
  )
}
