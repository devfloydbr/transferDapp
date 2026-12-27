import { brand, colors, type TornMark } from '@transfer/tokens'
import { motion } from 'motion/react'

import { timing } from './motion'

type LogoTone = 'color' | 'light' | 'mono'

const tones: Record<LogoTone, { bar: string; stub: string; letters: string }> =
  {
    color: { bar: colors.ink, stub: colors.chestnut, letters: colors.ink },
    light: { bar: colors.sage, stub: colors.white, letters: colors.white },
    mono: { bar: colors.ink, stub: colors.ink, letters: colors.ink }
  }

export interface LogoProps {
  height?: number
  /** `light` é para fundo escuro. */
  tone?: LogoTone
  /** Começa com o bilhete inteiro e solta o canhoto. */
  animated?: boolean
}

export function Logo({ height = 48, tone, animated }: LogoProps) {
  return (
    <Mark
      animated={animated}
      height={height}
      letters={brand.logo.letters}
      mark={brand.logo}
      tone={tone}
    />
  )
}

/** Só o "T" de bilhete, para espaço quadrado. */
export function LogoSymbol({ height = 48, tone, animated }: LogoProps) {
  return (
    <Mark animated={animated} height={height} mark={brand.symbol} tone={tone} />
  )
}

interface MarkProps extends LogoProps {
  height: number
  mark: TornMark
  letters?: string
}

function Mark({
  height,
  mark,
  letters,
  tone = 'color',
  animated = false
}: MarkProps) {
  const { x, y, rotate, originX, originY } = mark.whole
  return (
    <svg
      aria-label="Transfer"
      height={height}
      role="img"
      style={{ display: 'block', flexShrink: 0, overflow: 'visible' }}
      viewBox={`0 0 ${mark.width} ${mark.height}`}
      width={(mark.width * height) / mark.height}
    >
      <path d={mark.bar} fill={tones[tone].bar} />
      <motion.path
        animate={{ x: 0, y: 0, rotate: 0 }}
        d={mark.stub}
        fill={tones[tone].stub}
        initial={animated ? { x, y, rotate } : false}
        style={{
          transformBox: 'view-box',
          transformOrigin: `${originX}px ${originY}px`
        }}
        transition={{ ...timing('slow', 'snap'), delay: 0.3 }}
      />
      {letters && (
        <path d={letters} fill={tones[tone].letters} fillRule="evenodd" />
      )}
    </svg>
  )
}
