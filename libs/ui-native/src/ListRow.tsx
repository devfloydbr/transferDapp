import { Text, View } from 'react-native'

export interface ListRowProps {
  title: string
  detail?: string
  value: string
}

export function ListRow({ title, detail, value }: ListRowProps) {
  return (
    <View
      accessible
      className="flex-row items-center justify-between gap-4 border-b border-border py-3"
    >
      <View className="flex-1 gap-0.5">
        <Text className="font-medium text-base text-title">{title}</Text>
        {detail && (
          <Text className="font-sans text-sm text-body">{detail}</Text>
        )}
      </View>
      <Text className="font-medium text-base text-title">{value}</Text>
    </View>
  )
}
