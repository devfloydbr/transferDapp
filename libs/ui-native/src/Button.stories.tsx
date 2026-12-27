import type { Meta, StoryObj } from '@storybook/react-native-web-vite'

import { Button } from './Button'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: { title: 'Comprar ingresso', onPress: () => {} }
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Danger: Story = {
  args: { variant: 'danger', title: 'Remover carteira' }
}
export const Loading: Story = { args: { loading: true } }
export const Disabled: Story = { args: { disabled: true } }
