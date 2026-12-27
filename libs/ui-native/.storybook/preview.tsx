import type { Preview } from '@storybook/react-native-web-vite'
import { View } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import './global.css'

const preview: Preview = {
  decorators: [
    (Story) => (
      <SafeAreaProvider>
        <View className="w-full max-w-sm min-h-screen bg-background p-6">
          <Story />
        </View>
      </SafeAreaProvider>
    )
  ],
  parameters: { layout: 'fullscreen' }
}

export default preview
