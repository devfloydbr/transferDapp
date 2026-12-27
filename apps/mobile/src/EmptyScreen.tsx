import { Text, View } from 'react-native'

interface EmptyScreenProps {
  title: string
  message: string
}

export function EmptyScreen({ title, message }: EmptyScreenProps) {
  return (
    <View className="flex-1 items-center justify-center gap-2 bg-background px-8">
      <Text className="font-display text-3xl text-primary">{title}</Text>
      <Text className="text-center font-sans text-base text-body">
        {message}
      </Text>
    </View>
  )
}
