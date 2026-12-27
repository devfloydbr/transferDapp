import { chakra } from '@chakra-ui/react'
import type { PropsWithChildren } from 'react'

type StatusTone = 'neutral' | 'positive' | 'attention' | 'danger'

const tones: Record<StatusTone, { bg: string; color: string }> = {
  neutral: { bg: 'transfer.sage', color: 'transfer.title' },
  positive: { bg: 'transfer.forest', color: 'transfer.white' },
  attention: { bg: 'transfer.chestnut', color: 'transfer.white' },
  danger: { bg: 'transfer.danger', color: 'transfer.white' }
}

export interface StatusChipProps extends PropsWithChildren {
  tone?: StatusTone
}

export function StatusChip({ tone = 'neutral', children }: StatusChipProps) {
  return (
    <chakra.span
      borderRadius="sm"
      display="inline-block"
      fontSize="sm"
      fontWeight="600"
      px="2"
      py="0.5"
      {...tones[tone]}
    >
      {children}
    </chakra.span>
  )
}
