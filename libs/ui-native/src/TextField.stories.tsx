import type { Meta, StoryObj } from '@storybook/react-native-web-vite'

import { TextField } from './TextField'

const meta = {
  title: 'Componentes/TextField',
  component: TextField,
  args: { label: 'Nome do evento' }
} satisfies Meta<typeof TextField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Multiline: Story = {
  args: { label: 'Frase de recuperação', multiline: true }
}
export const WithError: Story = {
  args: { error: 'Escreva o nome do evento.' }
}
