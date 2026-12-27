import type { Meta, StoryObj } from '@storybook/react-native-web-vite'
import { colors } from '@transfer/tokens'
import { Text, View } from 'react-native'

const meta = { title: 'Fundamentos' } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Colors: Story = {
  render: () => (
    <View className="gap-3">
      {Object.entries(colors).map(([name, value]) => (
        <View key={name} className="flex-row items-center gap-4">
          <View
            className="h-12 w-20 rounded-md border border-border"
            style={{ backgroundColor: value }}
          />
          <Text className="font-medium text-base text-title">{name}</Text>
          <Text className="font-sans text-sm text-body">{value}</Text>
        </View>
      ))}
    </View>
  )
}

export const Typography: Story = {
  render: () => (
    <View className="gap-4">
      <Text className="font-display text-5xl text-title">14 mar</Text>
      <Text className="font-display text-2xl text-title">Próximos eventos</Text>
      <Text className="font-medium text-base text-title">Comprar ingresso</Text>
      <Text className="font-sans text-base text-body">
        Portões abrem às 19h. O código muda a cada 15 segundos.
      </Text>
    </View>
  )
}
