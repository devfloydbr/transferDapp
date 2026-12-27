import '../global.css'

import { colors, fonts } from '@transfer/tokens'
import { transferFonts } from '@transfer/ui-native/fonts'
import { useFonts } from 'expo-font'
import { Tabs } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'
import { useEffect } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'

void SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(transferFonts)
  const ready = fontsLoaded || fontError !== null

  useEffect(() => {
    if (ready) SplashScreen.hide()
  }, [ready])

  if (!ready) return null

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Tabs
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: colors.background },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.body,
          tabBarLabelStyle: { fontFamily: fonts.medium }
        }}
      >
        <Tabs.Screen name="index" options={{ title: 'Eventos' }} />
        <Tabs.Screen name="wallet" options={{ title: 'Carteira' }} />
      </Tabs>
    </SafeAreaProvider>
  )
}
