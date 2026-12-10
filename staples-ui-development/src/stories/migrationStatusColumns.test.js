import { getMigrationColumns, getMigrationGroups, matchesMigrationSearch, hasRemainingMigrationWork } from './migrationStatusColumns'
import migrationStatusData from './migrationStatusData.json'

describe('migration tracker columns', () => {
  const columns = getMigrationColumns(migrationStatusData.migrations)
  it('functional: keeps historical icon status IDs and initializes separate checkpoints', () => {
    const iconColumns = getMigrationGroups(columns).find(({ id }) => id === 'individualIconImports').columns
    expect(iconColumns.map(({ label }) => label)).toEqual([
      'Icon',
      'Logo',
      'DoubleIcon',
      'CircleIcon',
      'ProductHighlight',
      'QuantityBadge',
      'ToggleIcon',
      'Quantity',
      'Filter',
      'VisualFilter.Item',
      'Selector',
      'Dropdown',
      'SingleDatePicker',
      'DeliveryButton',
    ])
    expect(new Set(columns.map(({ id }) => id)).size).toBe(columns.length)
    expect(iconColumns.every(({ defaultStatus, documentationUrl }) => defaultStatus === 'unknown' && documentationUrl.includes('icon-imports--icon-import-migration'))).toBe(true)
    expect(iconColumns.every(({ consumerReady, priority }) => consumerReady && priority === 'High')).toBe(true)
  })

  it('functional: keeps token and component groups aligned with their leaf columns', () => {
    const groups = getMigrationGroups(columns)
    expect(groups.find(({ id }) => id === 'tokens').columns).toHaveLength(6)
    expect(groups.find(({ id }) => id === 'styledComponents').columns.map(({ id }) => id)).toEqual(['styledComponentsImage', 'styledComponentsResponsiveImage'])
    expect(groups.flatMap(({ columns: groupColumns }) => groupColumns)).toEqual(columns)
  })

  it('functional: searches applications and filters remaining work within the selected migration area', () => {
    const repo = { repo: 'my-app', domain: 'Checkout', lead: 'Example Owner', migrations: { fonts: 'completed', iconDirectImports: 'unknown', iconVerification: 'notApplicable' } }
    expect(matchesMigrationSearch(repo, ' CHECKOUT ')).toBe(true)
    expect(matchesMigrationSearch(repo, 'example')).toBe(true)
    expect(matchesMigrationSearch(repo, 'missing')).toBe(false)
    expect(hasRemainingMigrationWork(repo, [{ id: 'fonts' }, { id: 'iconVerification' }])).toBe(false)
    expect(hasRemainingMigrationWork(repo, [{ id: 'iconDirectImports' }])).toBe(true)
  })
})
