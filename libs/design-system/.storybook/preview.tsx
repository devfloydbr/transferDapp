import type { Preview } from '@storybook/react-vite'

import { TransferProvider } from '../src'

const preview: Preview = {
  decorators: [
    (Story) => (
      <TransferProvider>
        <Story />
      </TransferProvider>
    )
  ],
  parameters: { layout: 'padded' }
}

export default preview
