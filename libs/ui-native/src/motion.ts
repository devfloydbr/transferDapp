import { motion } from '@transfer/tokens'
import { Easing, type WithTimingConfig } from 'react-native-reanimated'

/** Com "reduzir movimento" ligado no aparelho, o Reanimated pula direto para o fim. */
export function timing(
  duration: keyof typeof motion.duration,
  ease: keyof typeof motion.ease
): WithTimingConfig {
  return {
    duration: motion.duration[duration],
    easing: Easing.bezier(...motion.ease[ease])
  }
}
