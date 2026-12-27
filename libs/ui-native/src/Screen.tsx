import type { PropsWithChildren } from 'react'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export function Screen({ children }: PropsWithChildren) {
  const { top, bottom } = useSafeAreaInsets()
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      <View
        className="w-full max-w-xl flex-1 gap-6 self-center px-6"
        style={{ paddingTop: top + 24, paddingBottom: bottom + 24 }}
      >
        {children}
      </View>
    </ScrollView>
  )
}
