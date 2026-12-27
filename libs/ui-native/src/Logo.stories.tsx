import type { Meta, StoryObj } from '@storybook/react-native-web-vite'
import { View } from 'react-native'

import { Logo, LogoSymbol } from './Logo'

const meta = {
  title: 'Componentes/Logo',
  component: Logo,
  args: { height: 56 }
} satisfies Meta<typeof Logo>

export default meta
type Story = StoryObj<typeof meta>

export const Color: Story = {}
export const Mono: Story = { args: { tone: 'mono' } }
export const Light: Story = {
  render: (args) => (
    <View className="bg-ink p-6">
      <Logo {...args} tone="light" />
    </View>
  )
}
export const Symbol: Story = {
  render: () => <LogoSymbol height={140} animated />
}
export const Tearing: Story = { args: { animated: true } }
