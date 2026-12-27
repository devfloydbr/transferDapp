import type { Meta, StoryObj } from '@storybook/react-native-web-vite'
import { View } from 'react-native'

import { TicketCard } from './TicketCard'

const meta = {
  title: 'Componentes/TicketCard',
  component: TicketCard,
  decorators: [
    (Story) => (
      <View className="w-40">
        <Story />
      </View>
    )
  ],
  args: {
    name: 'Noite do Vinil',
    batch: 'Lote 1, nº 37 de 200',
    status: 'Ativo'
  }
} satisfies Meta<typeof TicketCard>

export default meta
type Story = StoryObj<typeof meta>

export const Active: Story = {}
export const Used: Story = { args: { status: 'Usado', used: true } }
export const Cancelled: Story = {
  args: { status: 'Cancelado', tone: 'danger' }
}
export const LongName: Story = {
  args: { name: 'Festival de Inverno da Serra, segunda noite, palco principal' }
}
