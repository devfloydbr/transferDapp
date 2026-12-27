/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}', '../../libs/ui-native/src/**/*.{ts,tsx}'],
  presets: [
    require('nativewind/preset'),
    require('@transfer/tokens/tailwind-preset').default
  ]
}
