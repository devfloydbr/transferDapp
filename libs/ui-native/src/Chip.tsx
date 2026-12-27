import { Pressable, Text } from 'react-native'

export interface ChipProps {
  label: string
  selected?: boolean
  onPress(): void
}

export function Chip({ label, selected = false, onPress }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      hitSlop={4}
      onPress={onPress}
      className={`min-h-11 justify-center rounded-md px-4 active:opacity-80 ${selected ? 'bg-primary' : 'bg-surface'}`}
    >
      <Text
        className={`font-medium text-sm ${selected ? 'text-surface' : 'text-title'}`}
      >
        {label}
      </Text>
    </Pressable>
  )
}
