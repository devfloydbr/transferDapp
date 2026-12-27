import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.tsx'],
  core: { disableTelemetry: true },
  framework: '@storybook/react-vite',
  // Com o `ui-native:storybook` aberto, os componentes do celular aparecem no mesmo menu.
  refs: (config, { configType }) =>
    configType === 'DEVELOPMENT'
      ? {
          ...config,
          'ui-native': { title: 'Celular', url: 'http://localhost:6016' }
        }
      : { ...config }
}

export default config
