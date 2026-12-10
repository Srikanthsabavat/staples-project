import react from '@vitejs/plugin-react'
import { mergeConfig } from 'vite'

const config = {
  staticDirs: ['../public'],
  stories: [
    '../src/**/*.stories.@(js|jsx|ts|tsx)',
  ],
  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-vitest',
  ],
  docs: {
    autodocs: true,
  },
  features: {
    menuOnboardingChecklist: false,
    sidebarOnboardingChecklist: false,
  },
  tags: {
    stable: {},
    'a11y-reviewed': {},
    'needs-a11y': {},
    internal: {},
  },
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (config) => mergeConfig(config, {
    plugins: [react({ include: /\.[jt]sx?$/ })],
    esbuild: {
      loader: 'jsx',
      include: /.*\.[jt]sx?$/,
      exclude: [],
    },
    optimizeDeps: {
      esbuildOptions: {
        loader: {
          '.js': 'jsx',
        },
      },
    },
    build: {
      commonjsOptions: {
        include: [/tailwind\.config\.js$/, /node_modules/],
      },
    },
  }),
}

export default config
