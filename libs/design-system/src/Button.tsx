import {
  Button as ChakraButton,
  type ButtonProps as ChakraButtonProps
} from '@chakra-ui/react'

type ButtonVariant = 'primary' | 'secondary' | 'danger'

export interface ButtonProps
  extends Omit<ChakraButtonProps, 'variant' | 'size' | 'colorPalette'> {
  variant?: ButtonVariant
}

const variants: Record<ButtonVariant, ChakraButtonProps> = {
  primary: { bg: 'transfer.primary', color: 'transfer.surface' },
  secondary: {
    bg: 'transfer.surface',
    color: 'transfer.primary',
    borderColor: 'transfer.primary'
  },
  danger: { bg: 'transfer.danger', color: 'transfer.surface' }
}

export function Button({ variant = 'primary', ...props }: ButtonProps) {
  return (
    <ChakraButton
      _hover={{ opacity: 0.9 }}
      borderColor="transparent"
      borderRadius="md"
      borderWidth="1px"
      fontSize="md"
      fontWeight="600"
      h="11"
      px="5"
      {...variants[variant]}
      {...props}
    />
  )
}
