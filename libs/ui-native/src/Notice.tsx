import type { PropsWithChildren } from 'react'
import { Text, View } from 'react-native'

export interface NoticeProps extends PropsWithChildren {
  title: string
  message?: string
  tone?: 'info' | 'danger'
}

/** Aviso com espaço para um botão. `danger` é lido na hora pelo leitor de tela. */
export function Notice({
  title,
  message,
  tone = 'info',
  children
}: NoticeProps) {
  const danger = tone === 'danger'
  return (
    <View
      accessibilityRole={danger ? 'alert' : undefined}
      className={`gap-3 rounded-md p-4 ${danger ? 'border border-danger bg-surface' : 'bg-sage'}`}
    >
      <View className="gap-1">
        <Text
          className={`font-medium text-base ${danger ? 'text-danger' : 'text-title'}`}
        >
          {title}
        </Text>
        {message && (
          <Text className="font-sans text-sm text-title">{message}</Text>
        )}
      </View>
      {children}
    </View>
  )
}
