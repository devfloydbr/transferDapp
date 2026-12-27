export interface BrandMark {
  width: number
  height: number
  bar: string
  stub: string
}

export interface TornMark extends BrandMark {
  whole: {
    x: number
    y: number
    rotate: number
    originX: number
    originY: number
  }
}

export const brand: {
  logo: TornMark & { letters: string }
  symbol: TornMark
  symbolSmall: BrandMark
}

export type ColorName =
  | 'sage'
  | 'mist'
  | 'forest'
  | 'chestnut'
  | 'ink'
  | 'white'
  | 'primary'
  | 'success'
  | 'danger'
  | 'background'
  | 'surface'
  | 'border'
  | 'title'
  | 'body'

export const colors: Record<ColorName, string>
export const fonts: Record<'sans' | 'medium' | 'display', string>
export const radii: Record<'sm' | 'md' | 'lg' | 'full', string>

type Bezier = readonly [number, number, number, number]

/** Durações em milissegundos e curvas cubic-bezier. */
export const motion: {
  duration: Record<'fast' | 'base' | 'slow', number>
  ease: Record<'standard' | 'snap', Bezier>
}
