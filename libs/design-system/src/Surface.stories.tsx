import type { Meta, StoryObj } from '@storybook/react-vite'

import { Surface } from './Surface'

const meta = {
  title: 'Componentes/Surface',
  component: Surface,
  args: { children: 'Noite do Vinil, 14 de março' }
} satisfies Meta<typeof Surface>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
