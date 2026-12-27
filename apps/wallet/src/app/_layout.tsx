import '../global.css'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Screen } from '@transfer/ui-native'
import { transferFonts } from '@transfer/ui-native/fonts'
import { useFonts } from 'expo-font'
import { Stack } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'
import { useEffect } from 'react'
import { Text } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import { WalletProvider, useWallet } from '../wallet/WalletProvider'

void SplashScreen.preventAutoHideAsync()

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1 } }
})

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <WalletProvider>
          <StatusBar style="dark" />
          <Navigator />
        </WalletProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  )
}

function Navigator() {
  const { status, address } = useWallet()
  const [fontsLoaded, fontError] = useFonts(transferFonts)
  const ready = status !== 'loading' && (fontsLoaded || fontError !== null)

  useEffect(() => {
    if (ready) SplashScreen.hide()
  }, [ready])

  if (!ready) return null

  // Offering "create wallet" here could make someone think theirs is gone.
  if (status === 'error') {
    return (
      <Screen>
        <Text className="font-display text-2xl text-title">
          Não foi possível abrir sua carteira
        </Text>
        <Text className="font-sans text-base text-body">
          O armazenamento seguro do aparelho não respondeu. Feche o app e abra
          de novo. Sua carteira não foi apagada.
        </Text>
      </Screen>
    )
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={address !== null}>
        <Stack.Screen name="index" />
        <Stack.Screen name="backup" />
      </Stack.Protected>
      <Stack.Protected guard={address === null}>
        <Stack.Screen name="welcome" />
        <Stack.Screen name="import" />
      </Stack.Protected>
    </Stack>
  )
}
