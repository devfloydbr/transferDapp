import '@fontsource-variable/google-sans'

import { ChakraProvider } from '@chakra-ui/react'
import { MotionConfig } from 'motion/react'
import type { PropsWithChildren } from 'react'

import { transferSystem } from './system'

/** Tema, fonte e respeito a "reduzir movimento". Envolva o app uma vez. */
export function TransferProvider({ children }: PropsWithChildren) {
  return (
    <ChakraProvider value={transferSystem}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ChakraProvider>
  )
}
