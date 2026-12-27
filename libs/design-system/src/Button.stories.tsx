import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from './Button'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: { children: 'Criar evento' }
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Danger: Story = {
  args: { variant: 'danger', children: 'Cancelar evento' }
}
export const Loading: Story = { args: { loading: true } }
export const Disabled: Story = { args: { disabled: true } }
