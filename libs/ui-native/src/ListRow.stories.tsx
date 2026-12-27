import type { Meta, StoryObj } from '@storybook/react-native-web-vite'

import { ListRow } from './ListRow'

const meta = {
  title: 'Componentes/ListRow',
  component: ListRow,
  args: { title: 'Figurinhas e fotos', detail: '4 estão à venda', value: '23' }
} satisfies Meta<typeof ListRow>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithoutDetail: Story = { args: { detail: undefined } }
