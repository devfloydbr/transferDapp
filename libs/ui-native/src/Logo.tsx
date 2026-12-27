import { brand, colors, type TornMark } from '@transfer/tokens'
import { useEffect } from 'react'
import { View } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming
} from 'react-native-reanimated'
import Svg, { Path } from 'react-native-svg'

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
  const scale = height / mark.height
  const width = mark.width * scale
  const viewBox = `0 0 ${mark.width} ${mark.height}`
  const { x, y, rotate, originX, originY } = mark.whole
  // 1 = bilhete inteiro, 0 = canhoto solto (o desenho final da marca).
  const whole = useSharedValue(animated ? 1 : 0)

  useEffect(() => {
    if (animated)
      whole.set(withDelay(300, withTiming(0, timing('slow', 'snap'))))
  }, [animated, whole])

  const stubStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: x * scale * whole.get() },
      { translateY: y * scale * whole.get() },
      { rotate: `${rotate * whole.get()}deg` }
    ]
  }))

  return (
    <View
      accessible
      accessibilityLabel="Transfer"
      accessibilityRole="image"
      style={{ width, height }}
    >
      <Svg width={width} height={height} viewBox={viewBox}>
        <Path d={mark.bar} fill={tones[tone].bar} />
        {letters && (
          <Path d={letters} fill={tones[tone].letters} fillRule="evenodd" />
        )}
      </Svg>
      <Animated.View
        style={[
          {
            position: 'absolute',
            width,
            height,
            transformOrigin: [originX * scale, originY * scale, 0]
          },
          stubStyle
        ]}
      >
        <Svg width={width} height={height} viewBox={viewBox}>
          <Path d={mark.stub} fill={tones[tone].stub} />
        </Svg>
      </Animated.View>
    </View>
  )
}
