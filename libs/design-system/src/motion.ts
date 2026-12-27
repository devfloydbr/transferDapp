import { motion as tokens } from '@transfer/tokens'
import type { Transition } from 'motion/react'

export function timing(
  duration: keyof typeof tokens.duration,
  ease: keyof typeof tokens.ease
): Transition {
  const [x1, y1, x2, y2] = tokens.ease[ease]
  return { duration: tokens.duration[duration] / 1000, ease: [x1, y1, x2, y2] }
}
