import type { Meta, StoryObj } from '@storybook/react-native-web-vite'

import { Chip } from './Chip'

const meta = {
  title: 'Componentes/Chip',
  component: Chip,
  args: { label: 'Figurinhas', onPress: () => {} }
} satisfies Meta<typeof Chip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Selected: Story = { args: { selected: true } }
