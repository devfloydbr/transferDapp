import { colors, fonts, radii } from './index.js'

/** @type {import('tailwindcss').Config} */
export default {
  content: [],
  theme: {
    extend: {
      colors,
      borderRadius: radii,
      fontFamily: Object.fromEntries(
        Object.entries(fonts).map(([name, family]) => [name, [family]])
      )
    }
  }
}
