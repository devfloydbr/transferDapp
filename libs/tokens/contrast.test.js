import assert from 'node:assert/strict'
import { test } from 'node:test'

import { colors } from './index.js'

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

// Pares de texto e fundo usados pelos componentes. Mínimo da WCAG AA: 4,5.
const pairs = [
  ['title', 'background'],
  ['title', 'surface'],
  ['title', 'sage'],
  ['body', 'background'],
  ['body', 'surface'],
  ['danger', 'background'],
  ['danger', 'surface'],
  ['white', 'primary'],
  ['white', 'danger'],
  ['white', 'forest'],
  ['white', 'chestnut'],
  ['sage', 'ink']
]

for (const [text, background] of pairs) {
  test(`${text} sobre ${background} é legível`, () => {
    const ratio = contrast(colors[text], colors[background])
    assert.ok(ratio >= 4.5, `contraste ${ratio.toFixed(2)}`)
  })
}
