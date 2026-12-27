import { InvalidMnemonicError } from '@transfer/wallet'
import { router } from 'expo-router'
import { useState } from 'react'
import { Text, TextInput, View } from 'react-native'

import { Button } from '../ui/Button'
import { Screen } from '../ui/Screen'
import { useScreenPrivacy } from '../ui/useScreenPrivacy'
import { useWallet } from '../wallet/WalletProvider'

export default function ImportScreen() {
  useScreenPrivacy()
  const { importWallet } = useWallet()
  const [phrase, setPhrase] = useState('')
  const [importing, setImporting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleImport() {
    setImporting(true)
    setError(null)
    try {
      await importWallet(phrase)
    } catch (cause) {
      setError(
        cause instanceof InvalidMnemonicError
          ? 'Frase inválida. Confira as palavras e a ordem.'
          : 'Não foi possível salvar a carteira. Tente de novo.'
      )
      setImporting(false)
    }
  }

  return (
    <Screen>
      <View className="gap-2">
        <Text className="font-display text-2xl text-title">
          Importar carteira
        </Text>
        <Text className="font-sans text-base text-body">
          Digite sua frase de recuperação, com as palavras na ordem e separadas
          por espaço.
        </Text>
      </View>
      <TextInput
        accessibilityLabel="Frase de recuperação"
        autoCapitalize="none"
        autoComplete="off"
        autoCorrect={false}
        className="min-h-36 rounded-2xl bg-surface p-4 font-sans text-base text-body"
        importantForAutofill="no"
        multiline
        onChangeText={setPhrase}
        spellCheck={false}
        textAlignVertical="top"
        value={phrase}
      />
      {error && (
        <Text accessibilityRole="alert" className="font-sans text-danger">
          {error}
        </Text>
      )}
      <View className="gap-3">
        <Button
          title="Importar"
          loading={importing}
          disabled={phrase.trim() === ''}
          onPress={handleImport}
        />
        <Button
          title="Voltar"
          variant="secondary"
          disabled={importing}
          onPress={() => router.back()}
        />
      </View>
    </Screen>
  )
}
