import { router } from 'expo-router'
import { useState } from 'react'
import { Text, View } from 'react-native'

import { Button } from '../ui/Button'
import { Screen } from '../ui/Screen'
import { useWallet } from '../wallet/WalletProvider'

export default function WelcomeScreen() {
  const { createWallet } = useWallet()
  const [creating, setCreating] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleCreate() {
    setCreating(true)
    setFailed(false)
    try {
      await createWallet()
    } catch {
      setFailed(true)
      setCreating(false)
    }
  }

  return (
    <Screen>
      <View className="flex-1 justify-center gap-3">
        <Text className="font-display text-4xl text-primary">
          Transfer Wallet
        </Text>
        <Text className="font-sans text-lg text-title">
          Seus ingressos e colecionáveis, guardados com você.
        </Text>
      </View>
      <View className="gap-3">
        {failed && (
          <Text accessibilityRole="alert" className="font-sans text-danger">
            Não foi possível criar a carteira. Tente de novo.
          </Text>
        )}
        <Button
          title="Criar carteira"
          loading={creating}
          onPress={handleCreate}
        />
        <Button
          title="Já tenho uma carteira"
          variant="secondary"
          disabled={creating}
          onPress={() => router.push('/import')}
        />
      </View>
    </Screen>
  )
}
