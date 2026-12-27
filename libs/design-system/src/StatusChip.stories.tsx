import type { Meta, StoryObj } from '@storybook/react-vite'

import { StatusChip } from './StatusChip'

const meta = {
  title: 'Componentes/StatusChip',
  component: StatusChip,
  args: { children: 'Rascunho' }
} satisfies Meta<typeof StatusChip>

export default meta
type Story = StoryObj<typeof meta>

export const Neutral: Story = {}
export const Positive: Story = {
  args: { tone: 'positive', children: 'À venda' }
}
export const Attention: Story = {
  args: { tone: 'attention', children: 'Últimos ingressos' }
}
export const Danger: Story = {
  args: { tone: 'danger', children: 'Cancelado' }
}
