import { createRequire } from 'node:module'
import { dirname } from 'node:path'

import type { StorybookConfig } from '@storybook/react-native-web-vite'
import { mergeConfig, type Plugin } from 'vite'

const styleSheet = `${dirname(
  createRequire(import.meta.url).resolve('react-native-web/package.json')
)}/dist/exports/StyleSheet`

// Na web, o Reanimated busca estas funções com `require` dentro de um módulo ES. O Vite não
// converte isso no build, o erro é engolido e nenhuma animação anda.
const reanimatedWebUtils: Plugin = {
  name: 'reanimated-web-utils',
  transform(_code, id) {
    if (!id.includes('js-reanimated/webUtils')) return
    return `
      export { default as createReactDOMStyle } from '${styleSheet}/compiler/createReactDOMStyle'
      export { createTransformValue, createTextShadowValue } from '${styleSheet}/preprocess'
    `
  }
}

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.tsx'],
  core: { disableTelemetry: true },
  typescript: { reactDocgen: false },
  viteFinal: (config) => mergeConfig(config, { plugins: [reanimatedWebUtils] }),
  framework: {
    name: '@storybook/react-native-web-vite',
    options: {
      pluginReactOptions: {
        jsxImportSource: 'nativewind',
        babel: { plugins: ['react-native-worklets/plugin'] }
      }
    }
  }
}

export default config
