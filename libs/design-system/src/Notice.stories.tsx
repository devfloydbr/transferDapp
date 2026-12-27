import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from './Button'
import { Notice } from './Notice'

const meta = {
  title: 'Componentes/Notice',
  component: Notice,
  args: {
    title: 'O lote 1 termina hoje',
    message: 'O lote 2 começa à meia-noite, por R$ 80.'
  }
} satisfies Meta<typeof Notice>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = {
  args: { children: <Button>Ver lotes</Button> }
}
export const Danger: Story = {
  args: {
    tone: 'danger',
    title: 'Não foi possível salvar o evento',
    message: 'Confira a conexão e tente de novo.'
  }
}
