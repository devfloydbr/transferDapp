import type { Meta, StoryObj } from '@storybook/react-native-web-vite'
import { useState } from 'react'
import { View } from 'react-native'

import { Button } from './Button'
import { StickerCard, StickerSlot } from './StickerCard'

const meta = {
  title: 'Componentes/StickerCard',
  component: StickerCard,
  args: { title: 'Portão Norte', detail: 'Noite do Vinil, comum' }
} satisfies Meta<typeof StickerCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ForSale: Story = { args: { price: 'R$ 6' } }
export const Slot: Story = { render: () => <StickerSlot /> }

export const Pasting: Story = {
  render: function Pasting(args) {
    const [pasted, setPasted] = useState(false)
    return (
      <View className="gap-6">
        {pasted ? <StickerCard {...args} pasting /> : <StickerSlot />}
        <Button
          title={pasted ? 'Descolar' : 'Colar figurinha'}
          onPress={() => setPasted(!pasted)}
        />
      </View>
    )
  }
}
