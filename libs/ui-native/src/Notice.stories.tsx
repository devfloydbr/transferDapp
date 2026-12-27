import type { Meta, StoryObj } from '@storybook/react-native-web-vite'

import { Button } from './Button'
import { Notice } from './Notice'

const meta = {
  title: 'Componentes/Notice',
  component: Notice,
  args: {
    title: 'Guarde sua frase de recuperação',
    message:
      'Sem ela, trocar de celular pode significar perder tudo que está aqui.'
  }
} satisfies Meta<typeof Notice>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = {
  args: { children: <Button title="Ver a frase" onPress={() => {}} /> }
}
export const Danger: Story = {
  args: {
    tone: 'danger',
    title: 'Não foi possível ler a frase',
    message: 'Tente de novo.'
  }
}
