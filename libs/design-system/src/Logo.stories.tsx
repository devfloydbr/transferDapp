import type { Meta, StoryObj } from '@storybook/react-vite'
import { Box } from '@chakra-ui/react'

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
    <Box bg="transfer.ink" p="6">
      <Logo {...args} tone="light" />
    </Box>
  )
}
export const Symbol: Story = {
  render: () => <LogoSymbol height={140} animated />
}
export const Tearing: Story = { args: { animated: true } }
