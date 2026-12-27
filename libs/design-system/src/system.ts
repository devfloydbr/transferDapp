import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'
import { colors, radii } from '@transfer/tokens'

const toTokens = <Name extends string>(values: Record<Name, string>) =>
  Object.fromEntries(
    Object.entries(values).map(([name, value]) => [name, { value }])
  ) as Record<Name, { value: string }>

const family = "'Google Sans Variable', system-ui, sans-serif"

export const transferSystem = createSystem(
  defaultConfig,
  defineConfig({
    theme: {
      tokens: {
        // Use como `transfer.forest`, para não confundir com as cores do Chakra.
        colors: { transfer: toTokens(colors) },
        radii: toTokens(radii),
        fonts: { body: { value: family }, heading: { value: family } }
      }
    },
    globalCss: {
      body: { bg: 'transfer.background', color: 'transfer.title' },
      '*:focus-visible': {
        outline: '2px solid {colors.transfer.chestnut}',
        outlineOffset: '2px'
      }
    }
  })
)
