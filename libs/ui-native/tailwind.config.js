/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}', './.storybook/*.tsx'],
  presets: [
    require('nativewind/preset'),
    require('@transfer/tokens/tailwind-preset').default
  ]
}
