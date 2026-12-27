import { colors } from '@transfer/tokens'
import { ActivityIndicator, Pressable, Text } from 'react-native'

type ButtonVariant = 'primary' | 'secondary' | 'danger'

export interface ButtonProps {
  title: string
  onPress(): void
  variant?: ButtonVariant
  loading?: boolean
  disabled?: boolean
}

const variants: Record<
  ButtonVariant,
  { root: string; text: string; spinner: string }
> = {
  primary: {
    root: 'bg-primary',
    text: 'text-surface',
    spinner: colors.surface
  },
  secondary: {
    root: 'border border-primary bg-surface',
    text: 'text-primary',
    spinner: colors.primary
  },
  danger: { root: 'bg-danger', text: 'text-surface', spinner: colors.surface }
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false
}: ButtonProps) {
  const styles = variants[variant]
  const blocked = disabled || loading
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: blocked, busy: loading }}
      disabled={blocked}
      onPress={onPress}
      className={`min-h-14 items-center justify-center rounded-md px-6 active:opacity-80 ${styles.root} ${disabled ? 'opacity-50' : ''}`}
    >
      {loading ? (
        <ActivityIndicator color={styles.spinner} />
      ) : (
        <Text className={`font-medium text-base ${styles.text}`}>{title}</Text>
      )}
    </Pressable>
  )
}
