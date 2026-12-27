import { Field, Input, type InputProps } from '@chakra-ui/react'

export interface TextFieldProps extends Omit<InputProps, 'size' | 'variant'> {
  label: string
  help?: string
  error?: string | null
}

export function TextField({
  label,
  help,
  error,
  required,
  disabled,
  ...input
}: TextFieldProps) {
  return (
    <Field.Root
      disabled={disabled}
      gap="2"
      invalid={Boolean(error)}
      required={required}
    >
      <Field.Label fontSize="md" fontWeight="600">
        {label}
      </Field.Label>
      <Input
        _invalid={{ borderColor: 'transfer.danger' }}
        bg="transfer.surface"
        borderColor="transfer.border"
        borderRadius="md"
        fontSize="md"
        h="11"
        {...input}
      />
      {help && !error && (
        <Field.HelperText color="transfer.body" fontSize="sm">
          {help}
        </Field.HelperText>
      )}
      <Field.ErrorText color="transfer.danger" fontSize="sm">
        {error}
      </Field.ErrorText>
    </Field.Root>
  )
}
