import { router } from 'expo-router'
import { useState } from 'react'
import { Text, View } from 'react-native'

import { Button } from '../ui/Button'
import { Screen } from '../ui/Screen'
import { useScreenPrivacy } from '../ui/useScreenPrivacy'
import { useWallet } from '../wallet/WalletProvider'

export default function BackupScreen() {
  useScreenPrivacy()
  const { revealMnemonic } = useWallet()
  const [words, setWords] = useState<string[] | null>(null)
  const [failed, setFailed] = useState(false)

  async function handleReveal() {
    setFailed(false)
    try {
      const phrase = await revealMnemonic()
      if (phrase) setWords(phrase.split(' '))
      else setFailed(true)
    } catch {
      setFailed(true)
    }
  }

  return (
    <Screen>
      <View className="gap-2">
        <Text className="font-display text-2xl text-title">
          Frase de recuperação
        </Text>
        <Text className="font-sans text-base text-body">
          Anote as palavras em papel, na ordem. Com elas você recupera a
          carteira em outro aparelho. Quem tiver a frase controla tudo, e sem
          ela ninguém consegue recuperar.
        </Text>
      </View>
      {words && (
        <View className="flex-row flex-wrap justify-between gap-y-2 rounded-2xl bg-surface p-4">
          {words.map((word, index) => (
            <Text
              key={index}
              className="w-[48%] font-medium text-base text-title"
            >
              {index + 1}. {word}
            </Text>
          ))}
        </View>
      )}
      {failed && (
        <Text accessibilityRole="alert" className="font-sans text-danger">
          Não foi possível ler a frase. Tente de novo.
        </Text>
      )}
      <View className="gap-3">
        {!words && <Button title="Mostrar frase" onPress={handleReveal} />}
        <Button
          title={words ? 'Já anotei' : 'Voltar'}
          variant={words ? 'primary' : 'secondary'}
          onPress={() => router.back()}
        />
      </View>
    </Screen>
  )
}
