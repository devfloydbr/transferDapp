import { Box, type BoxProps } from '@chakra-ui/react'

/** Área branca que agrupa conteúdo sobre o fundo do app. */
export function Surface(props: BoxProps) {
  return <Box bg="transfer.surface" borderRadius="md" p="6" {...props} />
}
