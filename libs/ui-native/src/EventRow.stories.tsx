import type { Meta, StoryObj } from '@storybook/react-native-web-vite'
import { View } from 'react-native'

import { EventRow } from './EventRow'

const meta = {
  title: 'Componentes/EventRow',
  component: EventRow,
  args: {
    day: '14',
    month: 'mar',
    name: 'Noite do Vinil',
    place: 'Galpão da Estação',
    price: 'R$ 60 no lote 1',
    onPress: () => {}
  }
} satisfies Meta<typeof EventRow>

export default meta
type Story = StoryObj<typeof meta>

export const List: Story = {
  render: (args) => (
    <View className="-mx-6">
      <EventRow {...args} tone="forest" />
      <EventRow
        {...args}
        day="21"
        name="Baile da Praça"
        place="Coreto Central"
        price="Grátis"
        tone="sage"
      />
      <EventRow
        {...args}
        day="04"
        month="abr"
        name="Festival de Inverno"
        place="Parque das Araucárias"
        price="R$ 140 no lote 2"
        tone="chestnut"
      />
      <EventRow
        {...args}
        day="11"
        month="abr"
        name="Roda de Samba"
        place="Bar do Porto"
        price="R$ 25"
      />
    </View>
  )
}
