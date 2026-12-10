import React, { useEffect, useMemo, useRef, useState } from 'react'
import styled from 'styled-components'
import migrationMap from '../icons/migration-map.json'
import iconCatalogMetadata from '../stories/iconCatalogMetadata.json'
import { tokens } from '../styles/tokens'
import directModules from './iconCatalogModules'

const pageSize = 36

const Controls = styled.div`
  display: grid;
  grid-template-columns: minmax(280px, 1fr) minmax(200px, 260px);
  gap: 16px;
  align-items: end;
  margin-bottom: 12px;
  label { display: grid; gap: 6px; font-size: 14px; font-weight: 700; }
  input, select {
    background: ${tokens.background_primary};
    box-sizing: border-box;
    color: ${tokens.color_text_primary};
    border: 1px solid ${tokens.color_border_primary};
    border-radius: 6px;
    font: inherit;
    min-height: 44px;
    padding: 8px 12px;
    min-width: 0;
  }
  input { width: 100%; }
  select { width: 100%; }
  @media (max-width: 760px) {
    grid-template-columns: 1fr 1fr;
    label:first-child { grid-column: 1 / -1; }
  }
  @media (max-width: 460px) {
    grid-template-columns: 1fr;
    label:first-child { grid-column: auto; }
  }
`
const Summary = styled.p`
  margin: 0 0 24px;
`
const Section = styled.section`
  margin: 28px 0 36px;
  h3 { font-size: 22px; margin-bottom: 4px; }
  > p { margin: 0 0 12px; }
`
const ScrollRegion = styled.div`
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 10px;
  max-height: min(88vh, 940px);
  min-height: 240px;
  overflow: auto;
  padding: 12px;
`
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
  gap: 12px;
`
const Card = styled.article`
  background: ${tokens.background_primary};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 10px;
  padding: 14px;
  min-width: 0;
`
const PreviewWindow = styled.div`
  position: relative;
`
const Preview = styled.button`
  border: 0;
  width: 100%;
  box-sizing: border-box;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 148px;
  padding: 8px;
  background: ${tokens.color_gray_100};
  border-radius: 8px;
  overflow: hidden;
  &:focus-visible { outline: 2px solid ${tokens.color_border_focus}; outline-offset: 3px; }
  svg, svg path { transition: fill 650ms ease, stroke 650ms ease; }
  @media (prefers-reduced-motion: reduce) {
    svg, svg path { transition: none; }
  }
`
const ColorIndicator = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 8px;
  left: 8px;
  width: 32px;
  height: 32px;
  padding: 4px;
  border: 0;
  background: transparent;
  color: ${({ $previewColor }) => tokens[$previewColor] || tokens.color_text_primary};
  transition: color 650ms ease;
  @media (prefers-reduced-motion: reduce) { transition: none; }
  cursor: default;
  &:focus-visible { outline: 2px solid ${tokens.color_border_focus}; outline-offset: 3px; }
`
const ImportCode = styled.code`
  display: block;
  margin: 10px 0;
  min-height: 3em;
  overflow-wrap: anywhere;
  font-size: 12px;
  line-height: 1.5;
`
const Metadata = styled.dl`
  display: grid;
  gap: 8px;
  margin: 12px 0;
  div {
    display: grid;
    gap: 2px;
  }
  dt {
    color: ${tokens.color_text_subtle};
    font-size: 12px;
    font-weight: 700;
  }
  dd {
    font-size: 13px;
    line-height: 1.4;
    margin: 0;
    overflow-wrap: anywhere;
  }
`
const ImportDetails = styled.details`
  margin-top: 10px;
  summary {
    align-items: center;
    cursor: pointer;
    display: flex;
    font-size: 14px;
    gap: 10px;
    justify-content: space-between;
    list-style: none;
    overflow-wrap: anywhere;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary > svg {
    flex: 0 0 20px;
    color: ${tokens.color_blue_700};
  }
  &[open] summary > svg {
    transform: rotate(180deg);
  }
  summary:focus-visible {
    outline: 2px solid ${tokens.color_border_focus};
    outline-offset: 3px;
  }
`
const Action = styled.button`
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 6px;
  background: ${tokens.background_primary};
  color: ${tokens.color_blue_700};
  cursor: pointer;
  padding: 8px 12px;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  &:hover { border-color: ${tokens.color_border_focus}; }
  &:focus-visible { outline: 2px solid ${tokens.color_border_focus}; outline-offset: 3px; }
`
const LoadMarker = styled.div`
  min-height: 1px;
`

const categoryLabels = {
  actions: 'Actions & status',
  brands: 'Brands & social',
  communication: 'Communication',
  content: 'Files & content',
  interface: 'General interface',
  navigation: 'Navigation',
  payment: 'Payment',
  people: 'People & accounts',
  print: 'Print & marketing',
  products: 'Products & supplies',
  rewards: 'Rewards & seasonal',
  services: 'Services & industries',
  shipping: 'Shipping & delivery',
  shopping: 'Shopping & orders',
  sustainability: 'Sustainability & supplier diversity',
  technology: 'Technology & media',
}
const colorBehaviorLabels = {
  recolorable: 'Customizable with the color prop',
  fixed: 'Fixed or multicolor',
}

const catalogEntries = migrationMap.map((entry) => ({
  ...entry,
  metadata: iconCatalogMetadata[`${entry.kind}:${entry.name}`],
}))
const categoryOptions = [...new Set(catalogEntries.map(({ metadata }) => metadata.category))]
  .sort((left, right) => categoryLabels[left].localeCompare(categoryLabels[right]))

const getImportStatement = (entry) => `import ${entry.component} from '${entry.importPath}'`

const previewColors = ['color_blue_700', 'color_red_600', 'color_green_600']

const CatalogCard = ({ entry, onCopy }) => {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [colorIndex, setColorIndex] = useState(0)
  const recolorable = entry.metadata.colorBehavior === 'recolorable'
  const previewing = recolorable && (hovered || focused || expanded)
  const detailsId = `${entry.kind}-${entry.name}-details`
  const colorLabel = recolorable
    ? 'Adjustable color: hover, focus, or open details to preview'
    : 'Fixed colors: not adjustable with the color prop'
  const DirectIcon = directModules(`./${entry.importPath.replace('staples-ui/dist/icons/', '')}.js`).default

  useEffect(() => {
    if (!previewing) return undefined
    setColorIndex(0)
    const motionPreference = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    let timer
    const updateMotion = () => {
      clearInterval(timer)
      if (!motionPreference?.matches) {
        timer = setInterval(() => setColorIndex((current) => (current + 1) % previewColors.length), 1300)
      }
    }
    updateMotion()
    motionPreference?.addEventListener?.('change', updateMotion)
    return () => {
      clearInterval(timer)
      motionPreference?.removeEventListener?.('change', updateMotion)
    }
  }, [previewing])

  return (
    <Card>
      <PreviewWindow>
        <Preview
          type="button"
          aria-label={`${expanded ? 'Hide' : 'Show'} import details preview for ${entry.name}`}
          aria-controls={detailsId}
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
        >
          <DirectIcon
            {...(entry.kind === 'logo' ? { height: 84 } : { size: 96 })}
            {...(previewing ? { color: previewColors[colorIndex] } : {})}
          />
        </Preview>
        <ColorIndicator
          $previewColor={previewing ? previewColors[colorIndex] : undefined}
          role="img"
          tabIndex={0}
          aria-label={`${entry.name}: ${colorLabel}`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4l-5.6 5.6a2.1 2.1 0 0 0 3 3l5.6-5.6a5 5 0 0 0 6.4-6.4l-3 3-3-3 3-3Z" />
            {!recolorable && <>
              <path
                d="M3 3l18 18"
                strokeWidth="5"
                stroke={tokens.color_gray_100}
              />
              <path d="M3 3l18 18" />
            </>}
          </svg>
        </ColorIndicator>
      </PreviewWindow>
      <ImportDetails
        id={detailsId}
        open={expanded}
        onToggle={(event) => setExpanded(event.currentTarget.open)}
      >
        <summary
          aria-label={`${expanded ? 'Hide' : 'Show'} import details for ${entry.name}`}
          title={`${expanded ? 'Hide' : 'Show'} import details for ${entry.name}`}
        >
          <strong>{entry.name}</strong>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <Metadata>
          <div><dt>Keywords</dt><dd>{entry.metadata.keywords.join(', ')}</dd></div>
          <div><dt>Category</dt><dd>{categoryLabels[entry.metadata.category]}</dd></div>
          <div><dt>Type</dt><dd>{entry.kind === 'logo' ? 'Logo' : 'Icon'}</dd></div>
          <div><dt>Color</dt><dd>{colorBehaviorLabels[entry.metadata.colorBehavior]}</dd></div>
          {entry.metadata.format === 'composite' && <div><dt>Structure</dt><dd>Layered icon</dd></div>}
        </Metadata>
        <ImportCode>{getImportStatement(entry)}</ImportCode>
        <Action
          type="button"
          onClick={() => onCopy(entry)}
          aria-label={`Copy import for ${entry.name}`}
        >Copy import</Action>
      </ImportDetails>
    </Card>
  )
}

export const copyMigrationText = async (text) => {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return
    }
  } catch (error) {
    // Some Storybook hosts block the Clipboard API; try the selection fallback.
  }
  const previousFocus = document.activeElement
  const input = document.createElement('textarea')
  input.value = text
  input.setAttribute('readonly', '')
  input.style.position = 'fixed'
  input.style.left = '-9999px'
  document.body.appendChild(input)
  input.select()
  let copied = false
  try {
    copied = document.execCommand('copy')
  } finally {
    input.remove()
    previousFocus?.focus()
  }
  if (!copied) throw new Error('Copy unavailable')
}

const CatalogSection = ({ entries, hasQuery, kind, total, onCopy }) => {
  const [limit, setLimit] = useState(pageSize)
  const regionRef = useRef(null)
  const markerRef = useRef(null)

  useEffect(() => { setLimit(pageSize) }, [entries])
  useEffect(() => {
    if (limit >= entries.length || !markerRef.current || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(([marker]) => {
      if (marker.isIntersecting) setLimit((current) => Math.min(current + pageSize, entries.length))
    }, { root: regionRef.current, rootMargin: '160px' })
    observer.observe(markerRef.current)
    return () => observer.disconnect()
  }, [entries.length, limit])

  const label = kind === 'logo' ? 'Logos' : 'Icons'
  const visibleCount = Math.min(limit, entries.length)
  const handleWheel = (event) => {
    const region = event.currentTarget
    const reachedBottom = region.scrollTop + region.clientHeight >= region.scrollHeight - 1

    if (event.deltaY <= 0 || !reachedBottom) return

    event.preventDefault()
    if (limit < entries.length) {
      setLimit((current) => Math.min(current + pageSize, entries.length))
      return
    }
    region.ownerDocument.defaultView.scrollBy(0, event.deltaY)
  }

  return (
    <Section aria-labelledby={`${kind}-catalog-heading`}>
      <h3 id={`${kind}-catalog-heading`}>{label}</h3>
      <p aria-live="polite">
        {visibleCount} visible
        {hasQuery && ` · ${entries.length} ${entries.length === 1 ? 'match' : 'matches'}`}
        {` · ${total} total ${label.toLowerCase()}`}
      </p>
      <ScrollRegion
        ref={regionRef}
        role="region"
        aria-label={`${label} import catalog`}
        tabIndex={0}
        onWheel={handleWheel}
      >
        {entries.length ? (
          <Grid>
            {entries.slice(0, limit).map((entry) => <CatalogCard
              key={`${entry.kind}-${entry.name}`}
              entry={entry}
              onCopy={onCopy}
            />)}
          </Grid>
        ) : <p>No matching {label.toLowerCase()}. Try another name.</p>}
        {limit < entries.length && <LoadMarker
          ref={markerRef}
          aria-hidden="true"
        />}
      </ScrollRegion>
    </Section>
  )
}

export function IconCatalog() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [copyStatus, setCopyStatus] = useState('')
  const totals = useMemo(() => ({
    icon: catalogEntries.filter(({ kind }) => kind === 'icon').length,
    logo: catalogEntries.filter(({ kind }) => kind === 'logo').length,
  }), [])
  const entries = useMemo(() => {
    const search = query.trim().toLowerCase()
    return catalogEntries.filter((entry) => (category === 'all' || entry.metadata.category === category)
      && [entry.name, entry.component, entry.kind, categoryLabels[entry.metadata.category], ...entry.metadata.keywords]
        .some((value) => value.toLowerCase().includes(search)))
      .sort((left, right) => left.name.localeCompare(right.name, undefined, { numeric: true }))
  }, [category, query])
  const icons = entries.filter(({ kind }) => kind === 'icon')
  const logos = entries.filter(({ kind }) => kind === 'logo')
  const isFiltered = Boolean(query.trim()) || category !== 'all'

  const copyImport = async (entry) => {
    try {
      await copyMigrationText(getImportStatement(entry))
      setCopyStatus(`Copied import for ${entry.name}.`)
    } catch (error) {
      setCopyStatus(`Copy unavailable. Select the import for ${entry.name} and copy it manually.`)
    }
  }

  return (
    <div>
      <Controls>
        <label htmlFor="icon-migration-search">Find an icon or logo
          <input
            id="icon-migration-search"
            type="search"
            placeholder="Name or keyword"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label htmlFor="icon-migration-category">Category
          <select
            id="icon-migration-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All categories</option>
            {categoryOptions.map((value) => <option
              key={value}
              value={value}
            >{categoryLabels[value]}</option>)}
          </select>
        </label>
      </Controls>
      <Summary aria-live="polite">
        {isFiltered ? `Matches: ${icons.length} ${icons.length === 1 ? 'icon' : 'icons'} and ${logos.length} ${logos.length === 1 ? 'logo' : 'logos'}. ` : ''}
        Full catalog: {totals.icon} icons and {totals.logo} logos.
      </Summary>
      {entries.length ? <>
        {icons.length > 0 && <CatalogSection
          entries={icons}
          hasQuery={isFiltered}
          kind="icon"
          total={totals.icon}
          onCopy={copyImport}
        />}
        {logos.length > 0 && <CatalogSection
          entries={logos}
          hasQuery={isFiltered}
          kind="logo"
          total={totals.logo}
          onCopy={copyImport}
        />}
      </> : <p>No matching icons or logos. Try another search or filter.</p>}
      <p role="status">{copyStatus}</p>
    </div>
  )
}
