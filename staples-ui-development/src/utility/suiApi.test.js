import { COMPONENT_STYLE_MIGRATION_COOKIE, DYNAMIC_FONT_FILES_COOKIE } from './cookieConstants'
import { createSuiApi } from './suiApi'

describe('SUIAPI', () => {
  beforeEach(() => {
    document.cookie = `${COMPONENT_STYLE_MIGRATION_COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
    document.cookie = `${DYNAMIC_FONT_FILES_COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
  })

  it('functional: reports each feature cookie name and current rollout state', () => {
    expect(createSuiApi().status()).toEqual({
      styledComponentMigration: {
        cookie: COMPONENT_STYLE_MIGRATION_COOKIE,
        exists: false,
        enabled: false,
        value: null,
      },
      dynamicFontFiles: {
        cookie: DYNAMIC_FONT_FILES_COOKIE,
        exists: false,
        enabled: false,
        value: null,
      },
    })
  })
})
