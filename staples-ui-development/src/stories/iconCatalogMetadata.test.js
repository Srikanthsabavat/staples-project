import migrationMap from '../icons/migration-map.json'
import iconCatalogMetadata from './iconCatalogMetadata.json'

describe('Storybook icon catalog metadata', () => {
  const consumerCategories = [
    'actions', 'brands', 'communication', 'content', 'interface', 'navigation', 'payment', 'people',
    'print', 'products', 'rewards', 'services', 'shipping', 'shopping', 'sustainability', 'technology',
  ]

  it('functional: provides a useful variable-length keyword set for every direct import', () => {
    expect(Object.keys(iconCatalogMetadata)).toHaveLength(migrationMap.length)

    migrationMap.forEach((entry) => {
      const metadata = iconCatalogMetadata[`${entry.kind}:${entry.name}`]

      expect(metadata).toBeDefined()
      expect(metadata.keywords.length).toBeGreaterThanOrEqual(3)
      expect(metadata.keywords.length).toBeLessThanOrEqual(10)
      expect(new Set(metadata.keywords).size).toBe(metadata.keywords.length)
      expect(metadata.keywords).toEqual(metadata.keywords.map((keyword) => keyword.trim().toLowerCase()))
      expect(consumerCategories).toContain(metadata.category)
    })

    expect(new Set(Object.values(iconCatalogMetadata).map(({ keywords }) => keywords.length)).size).toBeGreaterThan(1)
  })

  it('functional: includes visually reviewed synonyms and legacy metadata', () => {
    expect(iconCatalogMetadata['icon:relax'].keywords).toContain('bathtub')
    expect(iconCatalogMetadata['icon:closure'].keywords).toContain('bag')
    expect(iconCatalogMetadata['icon:closure'].keywords).not.toContain('close')
    expect(iconCatalogMetadata['icon:close'].keywords).toEqual(expect.arrayContaining(['x mark', 'cross']))
    expect(iconCatalogMetadata['icon:arrow-right'].keywords).toContain('right arrow')
    expect(iconCatalogMetadata['icon:thumbs-down'].keywords).toContain('dislike')
    expect(iconCatalogMetadata['icon:union'].keywords).toContain('delivery frequency')
    expect(iconCatalogMetadata['icon:delivery-truck']).toEqual(expect.objectContaining({ category: 'shipping', collection: 'double', format: 'composite' }))
    expect(iconCatalogMetadata['icon:close'].category).toBe('actions')
    expect(iconCatalogMetadata['icon:caret-down'].category).toBe('navigation')
    expect(iconCatalogMetadata['icon:human-resources'].category).toBe('people')
    expect(iconCatalogMetadata['logo:apple-pay'].category).toBe('payment')
    expect(iconCatalogMetadata['icon:caret-down'].format).toBe('rotated')
    expect(iconCatalogMetadata['logo:apple-pay']).toEqual(expect.objectContaining({ collection: 'logo', format: 'large', colorBehavior: 'fixed' }))
  })
})
