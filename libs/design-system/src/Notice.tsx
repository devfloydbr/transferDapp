import { Box, Stack, Text } from '@chakra-ui/react'
import type { PropsWithChildren } from 'react'

export interface NoticeProps extends PropsWithChildren {
  title: string
  message?: string
  tone?: 'info' | 'danger'
}

/** Aviso com espaço para um botão. `danger` é lido na hora pelo leitor de tela. */
export function Notice({
  title,
  message,
  tone = 'info',
  children
}: NoticeProps) {
  const danger = tone === 'danger'
  return (
    <Stack
      align="flex-start"
      bg={danger ? 'transfer.surface' : 'transfer.sage'}
      borderColor={danger ? 'transfer.danger' : 'transparent'}
      borderRadius="md"
      borderWidth="1px"
      gap="3"
      p="4"
      role={danger ? 'alert' : undefined}
    >
      <Box>
        <Text
          color={danger ? 'transfer.danger' : 'transfer.title'}
          fontWeight="600"
        >
          {title}
        </Text>
        {message && <Text fontSize="sm">{message}</Text>}
      </Box>
      {children}
    </Stack>
  )
}
