import { Pressable, Text, View } from 'react-native'

type EventTone = 'forest' | 'sage' | 'chestnut' | 'surface'

const tones: Record<EventTone, { root: string; text: string }> = {
  forest: { root: 'bg-forest', text: 'text-surface' },
  sage: { root: 'bg-sage', text: 'text-title' },
  chestnut: { root: 'bg-chestnut', text: 'text-surface' },
  surface: { root: 'bg-surface', text: 'text-title' }
}

export interface EventRowProps {
  day: string
  month: string
  name: string
  place: string
  price: string
  tone?: EventTone
  onPress(): void
}

/** Faixa de um evento na lista. Alterne o `tone` para separar os dias. */
export function EventRow({
  day,
  month,
  name,
  place,
  price,
  tone = 'surface',
  onPress
}: EventRowProps) {
  const { root, text } = tones[tone]
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}, ${day} ${month}, ${place}, ${price}`}
      onPress={onPress}
      className={`min-h-36 flex-row gap-5 p-5 active:opacity-90 ${root}`}
    >
      <View className="w-16">
        <Text className={`font-display text-5xl ${text}`}>{day}</Text>
        <Text className={`font-sans text-base ${text}`}>{month}</Text>
      </View>
      <View className="flex-1 justify-between gap-4">
        <View className="gap-1">
          <Text className={`font-display text-xl ${text}`}>{name}</Text>
          <Text className={`font-sans text-sm ${text}`}>{place}</Text>
        </View>
        <Text className={`font-medium text-base ${text}`}>{price}</Text>
      </View>
    </Pressable>
  )
}
