import { ActivityIndicator, Pressable, Text } from 'react-native'

interface ButtonProps {
  title: string
  onPress(): void
  variant?: 'primary' | 'secondary'
  loading?: boolean
  disabled?: boolean
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false
}: ButtonProps) {
  const primary = variant === 'primary'
  const blocked = disabled || loading
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: blocked, busy: loading }}
      disabled={blocked}
      onPress={onPress}
      className={`min-h-14 items-center justify-center rounded-2xl px-6 active:opacity-80 ${
        primary ? 'bg-primary' : 'border border-primary bg-surface'
      } ${disabled ? 'opacity-50' : ''}`}
    >
      {loading ? (
        <ActivityIndicator color={primary ? '#FFFFFF' : '#5A32FF'} />
      ) : (
        <Text
          className={`font-medium text-base ${primary ? 'text-surface' : 'text-primary'}`}
        >
          {title}
        </Text>
      )}
    </Pressable>
  )
}
