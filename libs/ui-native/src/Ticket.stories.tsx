import type { Meta, StoryObj } from '@storybook/react-native-web-vite'
import { useState } from 'react'
import { View } from 'react-native'

import { Button } from './Button'
import { Ticket } from './Ticket'

const meta = {
  title: 'Componentes/Ticket',
  component: Ticket,
  args: {
    name: 'Noite do Vinil',
    batch: 'Lote 1, nº 37 de 200',
    sector: 'Pista',
    hint: 'O código muda a cada 15 segundos.',
    cover: <View className="h-40 bg-chestnut" />,
    code: <View className="h-28 w-28 bg-ink" />
  }
} satisfies Meta<typeof Ticket>

export default meta
type Story = StoryObj<typeof meta>

export const Valid: Story = {}
export const Used: Story = { args: { used: true } }

export const AtTheGate: Story = {
  render: function AtTheGate(args) {
    const [used, setUsed] = useState(false)
    return (
      <View className="gap-10">
        <Ticket {...args} used={used} />
        <Button
          title={used ? 'Recomeçar' : 'Passar na portaria'}
          onPress={() => setUsed(!used)}
        />
      </View>
    )
  }
}
