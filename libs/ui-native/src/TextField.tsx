import { Text, TextInput, type TextInputProps, View } from 'react-native'

export interface TextFieldProps extends Omit<TextInputProps, 'className'> {
  label: string
  error?: string | null
}

export function TextField({
  label,
  error,
  multiline,
  ...input
}: TextFieldProps) {
  return (
    <View className="gap-2">
      <Text className="font-medium text-base text-title">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        className={`rounded-md border bg-surface p-4 font-sans text-base text-title ${multiline ? 'min-h-36' : 'min-h-14'} ${error ? 'border-danger' : 'border-border'}`}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        {...input}
      />
      {error && (
        <Text
          accessibilityRole="alert"
          className="font-sans text-sm text-danger"
        >
          {error}
        </Text>
      )}
    </View>
  )
}
