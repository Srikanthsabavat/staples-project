import { createSuiApi, isDynamicFontFilesEnabled } from './suiApi'

export const installBrowserRollouts = () => {
  if (typeof window === 'undefined') {
    return
  }

  if (!window.SUIAPI) {
    window.SUIAPI = createSuiApi()

    if (process.env.NODE_ENV !== 'test') {
      // eslint-disable-next-line no-console
      console.info('SUIAPI loaded. Run SUIAPI.help() for available rollout commands.')
    }
  }

  if (isDynamicFontFilesEnabled()) {
    // Load font rollout code only after the tester has explicitly enabled it.
    const { installDynamicFontFiles } = require('../styles/dynamicFontFiles')

    installDynamicFontFiles()
  }
}
