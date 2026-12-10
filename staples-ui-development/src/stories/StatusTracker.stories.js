import React, { useMemo, useState } from 'react'
import { GuidePage, GuideHero, GuideNavigation } from '../doc-components/MigrationGuide'
import { getMigrationColumns, getMigrationGroups, matchesMigrationSearch, hasRemainingMigrationWork } from './migrationStatusColumns'
import migrationStatusData from './migrationStatusData.json'
import { storybookRoutePaths } from './storybookRoutes'

const statusMessageMarker = '[SUI_MIGRATION_STATUS]'
const migrationStatusStorageKey = 'suiMigrationStatusPendingUpdates'
const statusOptions = migrationStatusData.statuses
const statusById = statusOptions.reduce(
  (statuses, status) => ({
    ...statuses,
    [status.id]: status,
  }),
  {}
)
const statusColumns = getMigrationColumns(migrationStatusData.migrations)
const migrationGroups = getMigrationGroups(statusColumns)
const defaultChatLink = migrationStatusData.defaultChatLink || ''
const fallbackStatusId = 'unknown'
const statusApiConfig = migrationStatusData.statusApi || {}
const statusLogFlowName = statusApiConfig.flowName || 'staples-ui-migration-status'
const splunkStatusIndexes = statusApiConfig.splunkIndexes?.length ? statusApiConfig.splunkIndexes : [statusApiConfig.splunkIndex || 'REQUIRED_SPLUNK_INDEX']
const splunkStatusIndexSearch = splunkStatusIndexes.map((index) => `index=${index}`).join(' OR ')
const splunkStatusEarliest = statusApiConfig.splunkEarliest || '1783900800'
const legacyStatusAliases = {
  inProgress: 'development',
}

const normalizeStatusId = (statusId) => legacyStatusAliases[statusId] || statusId

const getStatus = (statusId) => statusById[normalizeStatusId(statusId)] || statusById[fallbackStatusId]

const baseRepositories = migrationStatusData.repositories.map((repo) => ({
  ...repo,
  id: repo.id || repo.repo,
  lead: repo.lead || 'TBD',
  email: repo.email || '-',
  chatLink: repo.chatLink || defaultChatLink,
  migrations: statusColumns.reduce(
    (statuses, migration) => ({
      ...statuses,
      [migration.id]: repo.migrations?.[migration.id] || migration.defaultStatus || fallbackStatusId,
    }),
    {}
  ),
}))

const getStatusUpdateKey = ({ projectId, migration }) => `${projectId}:${migration}`

const getBrowserMigrationStatusApi = () => {
  if (typeof window === 'undefined') {
    return {}
  }

  return window.SUI_MIGRATION_STATUS_API || migrationStatusData.statusApi || {}
}

const getMigrationStatusHeaders = (api) => ({
  'Content-Type': 'application/json',
  ...(api.headers || {}),
})

const getMigrationStatusRequestBody = (api, update) => {
  const event = {
    ...update,
    marker: statusMessageMarker,
  }

  if (api.ingestBody === 'splunkHec') {
    return {
      event,
      source: api.source || 'staples-ui-storybook',
      sourcetype: api.sourcetype || 'staples-ui:migration-status',
    }
  }

  if (api.ingestBody === 'appLog') {
    return {
      flowName: statusLogFlowName,
      message: statusMessageMarker,
      metadata: event,
      requestType: 'migrationStatusUpdate',
      status: 'INFO',
    }
  }

  return event
}

const normalizeStatusUpdate = (update) => {
  if (!update || update.type !== 'migrationStatusUpdate' || !update.projectId || !update.migration || !statusById[normalizeStatusId(update.status)]) {
    return null
  }

  return {
    ...update,
    status: normalizeStatusId(update.status),
    updatedAt: update.updatedAt || new Date().toISOString(),
  }
}

const readPendingStatusUpdates = () => {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    return JSON.parse(window.localStorage.getItem(migrationStatusStorageKey)) || []
  } catch (error) {
    return []
  }
}

const writePendingStatusUpdates = (updates) => {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(migrationStatusStorageKey, JSON.stringify(updates))
  } catch (error) {
    // Local storage is a convenience cache; status changes still stay in React state when unavailable.
  }
}

const getLatestStatusUpdates = (updates) =>
  updates.reduce((latestUpdates, update) => {
    const normalizedUpdate = normalizeStatusUpdate(update)

    if (!normalizedUpdate) {
      return latestUpdates
    }

    const key = getStatusUpdateKey(normalizedUpdate)
    const previousUpdate = latestUpdates[key]

    if (!previousUpdate || new Date(normalizedUpdate.updatedAt) >= new Date(previousUpdate.updatedAt)) {
      return {
        ...latestUpdates,
        [key]: normalizedUpdate,
      }
    }

    return latestUpdates
  }, {})

const removePublishedStatusUpdates = (updates) =>
  updates.filter((update) => {
    const repo = baseRepositories.find(({ id }) => id === update.projectId)

    return repo?.migrations?.[update.migration] !== update.status
  })

const getRepositories = (statusUpdatesByKey) =>
  baseRepositories.map((repo) => ({
    ...repo,
    migrations: statusColumns.reduce((statuses, migration) => {
      const statusUpdate =
        statusUpdatesByKey[
          getStatusUpdateKey({
            projectId: repo.id,
            migration: migration.id,
          })
        ]

      return {
        ...statuses,
        [migration.id]: statusUpdate?.status || repo.migrations[migration.id],
      }
    }, {}),
  }))

const postStatusUpdate = (update) => {
  const api = getBrowserMigrationStatusApi()

  if (!api.ingestUrl || typeof fetch === 'undefined') {
    return Promise.reject(new Error('Migration status ingest endpoint is not configured.'))
  }

  return fetch(api.ingestUrl, {
    body: JSON.stringify(getMigrationStatusRequestBody(api, update)),
    credentials: api.credentials || 'include',
    headers: getMigrationStatusHeaders(api),
    method: api.ingestMethod || 'POST',
  }).then((response) => {
    if (!response.ok) {
      throw new Error('Unable to save migration status update.')
    }
  })
}

const getStatusUpdate = (repo, migrationId, statusId) => {
  const migration = statusColumns.find((column) => column.id === migrationId)
  const status = getStatus(statusId)

  return {
    type: 'migrationStatusUpdate',
    source: 'storybook-status-tracker',
    projectId: repo.id,
    repo: repo.repo,
    migration: migrationId,
    migrationLabel: migration?.label || migrationId,
    status: status.id,
    statusLabel: status.label,
    updatedAt: new Date().toISOString(),
  }
}

const getRowSpans = (rows) => {
  const spans = {}

  rows.forEach((row, index) => {
    if (index === 0 || row.domain !== rows[index - 1].domain) {
      spans[index] = rows.filter((repo) => repo.domain === row.domain).reduce((rowSpan) => rowSpan + 1, 0)
    }
  })

  return spans
}

const getMigrationStats = (rows, migrationId) => {
  const trackedRows = rows.filter((row) => row.migrations[migrationId] !== 'notApplicable')
  const completedRows = trackedRows.filter((row) => row.migrations[migrationId] === 'completed')
  const percentage = trackedRows.length ? Math.round((completedRows.length / trackedRows.length) * 100) : 0

  return `${percentage}% (${completedRows.length}/${trackedRows.length})`
}

const getSplunkStatusQuery = ({ includeLastPulledFilter = true } = {}) => {
  const lastPulledAtFilter = includeLastPulledFilter && statusApiConfig.lastPulledAt ? `\n| where updatedAt > "${statusApiConfig.lastPulledAt}"` : ''

  return `(${splunkStatusIndexSearch}) "[SUI_MIGRATION_STATUS]" "${statusLogFlowName}"
| spath path=metadata.projectId output=metadataProjectId
| spath path=metadata.repo output=metadataRepo
| spath path=metadata.migration output=metadataMigration
| spath path=metadata.migrationLabel output=metadataMigrationLabel
| spath path=metadata.status output=metadataStatus
| spath path=metadata.statusLabel output=metadataStatusLabel
| spath path=metadata.updatedAt output=metadataUpdatedAt
| spath path=body.metadata.projectId output=bodyProjectId
| spath path=body.metadata.repo output=bodyRepo
| spath path=body.metadata.migration output=bodyMigration
| spath path=body.metadata.migrationLabel output=bodyMigrationLabel
| spath path=body.metadata.status output=bodyStatus
| spath path=body.metadata.statusLabel output=bodyStatusLabel
| spath path=body.metadata.updatedAt output=bodyUpdatedAt
| spath path=requestBody.metadata.projectId output=requestProjectId
| spath path=requestBody.metadata.repo output=requestRepo
| spath path=requestBody.metadata.migration output=requestMigration
| spath path=requestBody.metadata.migrationLabel output=requestMigrationLabel
| spath path=requestBody.metadata.status output=requestStatus
| spath path=requestBody.metadata.statusLabel output=requestStatusLabel
| spath path=requestBody.metadata.updatedAt output=requestUpdatedAt
| eval projectId=coalesce(metadataProjectId, bodyProjectId, requestProjectId)
| eval repo=coalesce(metadataRepo, bodyRepo, requestRepo)
| eval migration=coalesce(metadataMigration, bodyMigration, requestMigration)
| eval migrationLabel=coalesce(metadataMigrationLabel, bodyMigrationLabel, requestMigrationLabel)
| eval status=coalesce(metadataStatus, bodyStatus, requestStatus)
| eval statusLabel=coalesce(metadataStatusLabel, bodyStatusLabel, requestStatusLabel)
| eval updatedAt=coalesce(metadataUpdatedAt, bodyUpdatedAt, requestUpdatedAt)
| where isnotnull(projectId) AND isnotnull(migration) AND isnotnull(status)
${lastPulledAtFilter}
| dedup projectId migration status updatedAt
| eval updatedAtReadable=strftime(strptime(updatedAt, "%Y-%m-%dT%H:%M:%S.%3NZ"), "%m/%d/%Y %I:%M:%S %p UTC")
| eval statusUpdateJson="{\\"projectId\\":\\"".projectId."\\",\\"repo\\":\\"".repo."\\",\\"migration\\":\\"".migration."\\",\\"migrationLabel\\":\\"".migrationLabel."\\",\\"status\\":\\"".status."\\",\\"statusLabel\\":\\"".statusLabel."\\",\\"updatedAt\\":\\"".updatedAt."\\"}"
| table updatedAtReadable updatedAt projectId repo migration migrationLabel status statusLabel statusUpdateJson
| sort 0 updatedAt`
}

const getSplunkStatusRawQuery = () => `(${splunkStatusIndexSearch}) ("[SUI_MIGRATION_STATUS]" OR "SUI_MIGRATION_STATUS" OR "${statusLogFlowName}" OR "storybook-status-tracker" OR "migrationStatusUpdate")
| spath
| eval flowName=coalesce(flowName, 'body.flowName', 'requestBody.flowName')
| eval requestType=coalesce(requestType, 'body.requestType', 'requestBody.requestType')
| eval env=coalesce('headers.x-stpl-env', 'body.headers.x-stpl-env', 'requestBody.headers.x-stpl-env')
| eval eventTimeReadable=strftime(_time, "%m/%d/%Y %I:%M:%S %p %Z")
| table eventTimeReadable _time index env flowName requestType host source sourcetype _raw
| sort 0 -_time`

const getSplunkSearchUrl = (query) => `https://staples.splunkcloud.com/en-US/app/ecom_cnc/search?q=${encodeURIComponent(`search ${query}`)}&earliest=${encodeURIComponent(splunkStatusEarliest)}&latest=now`

const getSplunkStatusSearchUrl = () => getSplunkSearchUrl(getSplunkStatusQuery())

const getSplunkStatusRawSearchUrl = () => getSplunkSearchUrl(getSplunkStatusRawQuery())

const useDragSafeLinkHandlers = () => {
  const [pointerStart, setPointerStart] = useState(null)
  const [isDragging, setIsDragging] = useState(false)

  const handlePointerDown = (event) => {
    setPointerStart({ x: event.clientX, y: event.clientY })
    setIsDragging(false)
  }

  const handlePointerMove = (event) => {
    if (!pointerStart) {
      return
    }

    const movedX = Math.abs(event.clientX - pointerStart.x)
    const movedY = Math.abs(event.clientY - pointerStart.y)

    if (movedX > 6 || movedY > 6) {
      setIsDragging(true)
    }
  }

  const handlePointerUp = () => {
    window.setTimeout(() => {
      setPointerStart(null)
      setIsDragging(false)
    }, 0)
  }

  const handleClick = (event) => {
    if (isDragging) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  return {
    onClick: handleClick,
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
  }
}

const StatusBadge = ({ status }) => (
  <span
    style={{
      display: 'inline-block',
      minWidth: 110,
      padding: '4px 10px',
      borderRadius: 999,
      textAlign: 'center',
      color: getStatus(status).textColor,
      backgroundColor: getStatus(status).color,
      fontSize: 12,
      fontWeight: 700,
    }}
  >
    {getStatus(status).label}
  </span>
)

const StatusLegend = () => (
  <section
    style={{
      background: '#f7f9fb',
      border: '1px solid #d8dadd',
      borderRadius: 4,
      margin: '0 0 24px',
      padding: 16,
    }}
  >
    <h2
      style={{ fontSize: 18, margin: '0 0 8px' }}
    >
      Status examples
    </h2>
    <p
      style={{ lineHeight: 1.5, margin: '0 0 12px', maxWidth: 900 }}
    >
      The badges below show the available status values. Most consumer app values are placeholders until teams provide their migration updates; do not treat sample status colors as real app progress.
    </p>
    <div
      style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
    >
      {statusOptions.map((status) => (
        <StatusBadge
          key={status.id}
          status={status.id}
        />
      ))}
    </div>
  </section>
)

const SplunkStatusPull = () => (
  <section
    style={{
      background: '#f7f9fb',
      border: '1px solid #d8dadd',
      borderRadius: 4,
      margin: '0 0 24px',
      padding: 16,
    }}
  >
    <h2
      style={{ fontSize: 18, margin: '0 0 8px' }}
    >
      Splunk status pull
    </h2>
    <p
      style={{ lineHeight: 1.5, margin: '0 0 12px', maxWidth: 900 }}
    >
      Use unprocessed status updates for refresh exports. Zero results means the tracker is already current through the last pulled timestamp. Use all raw status logs only when debugging the underlying Splunk records.
    </p>
    <p
      style={{ lineHeight: 1.5, margin: '0 0 12px', maxWidth: 900 }}
    >
      Last pulled:
      {' '}
      <strong>
        {statusApiConfig.lastPulledAt || 'Not set; use the Splunk time picker to choose history.'}
      </strong>
    </p>
    <a
      href={getSplunkStatusSearchUrl()}
      target="_blank"
      rel="noreferrer"
      style={{
        background: '#fff',
        border: '1px solid #9aa3ad',
        borderRadius: 4,
        display: 'inline-block',
        color: '#1f2933',
        fontSize: 14,
        fontWeight: 700,
        padding: '8px 12px',
        textDecoration: 'none',
      }}
    >
      Open unprocessed status updates
    </a>
    <a
      href={getSplunkStatusRawSearchUrl()}
      target="_blank"
      rel="noreferrer"
      style={{
        border: '1px solid #9aa3ad',
        borderRadius: 4,
        display: 'inline-block',
        color: '#1f2933',
        fontSize: 14,
        fontWeight: 700,
        marginLeft: 8,
        padding: '8px 12px',
        textDecoration: 'none',
      }}
    >
      Open all raw status logs
    </a>
    <p
      style={{ color: '#5f6670', fontSize: 12, lineHeight: 1.5, margin: '10px 0 0', maxWidth: 900 }}
    >
      Save new status update exports as status-updates.csv. Save raw debug exports as raw.csv.
    </p>
  </section>
)

const StatusControl = ({ disabled = false, migration, onStatusChange, repo, saveState, status }) => (
  <div
    style={{ display: 'grid', gap: 6, minWidth: 140 }}
  >
    <select
      aria-label={`${repo.repo} ${migration.groupLabel} ${migration.label} status`}
      title={disabled ? 'Available when staples-ui marks this checkpoint complete' : 'Update status'}
      disabled={disabled}
      value={status}
      onChange={(event) => onStatusChange(repo, migration.id, event.target.value)}
      style={{ background: disabled ? '#eef1f4' : getStatus(status).color, color: disabled ? '#5f6670' : getStatus(status).textColor, border: '1px solid #9aa3ad', borderRadius: 6, padding: '8px 10px', font: 'inherit', fontSize: 12, fontWeight: 700, width: '100%', cursor: disabled ? 'not-allowed' : 'pointer' }}
    >
      {statusOptions.map((option) => <option
        key={option.id}
        value={option.id}
        style={{ background: '#fff', color: '#1f2933' }}
      >
        {option.label}
      </option>)}
    </select>
    {disabled && <small>
      Awaiting library readiness
    </small>}
    {saveState && <span
      role="status"
      style={{ color: saveState === 'failed' ? '#b3352d' : '#287c37', fontSize: 12 }}
    >
      {({ saving: 'Saving...', saved: 'Saved', failed: 'Save failed', pending: 'Pending publish' })[saveState]}
    </span>}
  </div>
)

const thStyle = {
  border: '1px solid #d8dadd',
  padding: 8,
  background: '#f4f5f6',
  color: '#1f2933',
  position: 'sticky',
  textAlign: 'center',
  top: 0,
  verticalAlign: 'top',
  zIndex: 2,
}

const stickyColumnWidths = {
  domain: 100,
  repo: 150,
}

const stickyColumnLefts = {
  domain: 0,
  repo: stickyColumnWidths.domain,
}

const getStickyColumnStyle = (column, zIndex = 4) => ({
  left: stickyColumnLefts[column],
  minWidth: stickyColumnWidths[column],
  position: 'sticky',
  width: stickyColumnWidths[column],
  zIndex,
})

const subHeaderStyle = {
  ...thStyle,
  background: '#e9edf2',
  textAlign: 'center',
  top: 35,
  zIndex: 3,
}

const tdStyle = {
  border: '1px solid #d8dadd',
  padding: 8,
  verticalAlign: 'top',
}

const groupBorderStyle = { borderLeft: '2px solid #9aa3ad' }

const getColumnGroupStyle = (columnIndex, columns = statusColumns) => (
  columnIndex === 0 || columns[columnIndex].groupId !== columns[columnIndex - 1].groupId ? groupBorderStyle : {}
)

const SectionRowHeader = ({ children }) => (
  <td
    colSpan={2}
    style={{
      ...tdStyle,
      background: '#fff8e6',
      fontWeight: 700,
      left: 0,
      minWidth: stickyColumnWidths.domain + stickyColumnWidths.repo,
      position: 'sticky',
      width: stickyColumnWidths.domain + stickyColumnWidths.repo,
      zIndex: 4,
    }}
  >
    {children}
  </td>
)

const InfoDisclosure = ({ label, ariaLabel, children, onToggle, tooltip }) => (
  <details
    onToggle={onToggle}
    style={{ position: 'relative' }}
  >
    <summary
      aria-label={ariaLabel}
      title={tooltip}
      style={{ color: '#005ea8', cursor: 'pointer', fontWeight: 700, whiteSpace: 'nowrap' }}
    >
      {label}
    </summary>
    <div
      style={{
        background: '#fff',
        border: '1px solid #9aa3ad',
        borderRadius: 6,
        boxShadow: '0 4px 14px rgb(0 0 0 / 16%)',
        left: 0,
        minWidth: 240,
        padding: 12,
        position: 'absolute',
        textAlign: 'left',
        top: 'calc(100% + 6px)',
        whiteSpace: 'normal',
        zIndex: 8,
      }}
    >
      {children}
    </div>
  </details>
)

const getPriorityReason = (migration) => migration.priorityReason || (
  migration.groupId === 'tokens'
    ? 'Design token migrations improve consistency and make future visual updates easier to maintain.'
    : 'Priority reflects the expected consumer impact and migration effort.'
)

const ContactDetails = ({ onToggle, row }) => (
  <InfoDisclosure
    label="Contact"
    ariaLabel={`Contact details for ${row.repo}`}
    onToggle={onToggle}
  >
    <strong>
      Team lead
    </strong>
    <div>
      {row.lead}
    </div>
    <strong
      style={{ display: 'block', marginTop: 8 }}
    >
      Email
    </strong>
    <a
      href={`mailto:${row.email}`}
    >
      {row.email}
    </a>
  </InfoDisclosure>
)

const MigrationLink = ({ href, children }) => (
  <a
    href={href}
    {...useDragSafeLinkHandlers()}
    target="_blank"
    rel="noreferrer"
  >
    {children}
  </a>
)

const RepositoryRow = ({ columns = statusColumns, isMigrationReadyForConsumers, onStatusChange, pendingStatusKeys, row, index, rowSpans, saveStateByKey, showControls = false }) => {
  const rowStyle = row.pinned || rowSpans?.[index] ? { borderTop: '2px solid #7f8892' } : {}
  const repoLinkHandlers = useDragSafeLinkHandlers()
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <tr>
      {rowSpans?.[index] ? (
        <td
          rowSpan={rowSpans[index]}
          style={{
            ...tdStyle,
            ...rowStyle,
            ...getStickyColumnStyle('domain'),
            fontWeight: 700,
            backgroundColor: '#fafafa',
            verticalAlign: 'middle',
            textAlign: 'center',
          }}
        >
          {row.domain}
        </td>
      ) : null}

      {!rowSpans ? (
        <td
          style={{
            ...tdStyle,
            ...rowStyle,
            ...getStickyColumnStyle('domain'),
            background: '#fff',
          }}
        >
          {row.domain}
        </td>
      ) : null}

      <td
        style={{
          ...tdStyle,
          ...rowStyle,
          ...getStickyColumnStyle('repo', isContactOpen ? 7 : 4),
          background: '#fff',
        }}
      >
        <a
          href={row.repoURL}
          {...repoLinkHandlers}
          target="_blank"
          rel="noreferrer"
        >
          {row.repo}
        </a>
        <ContactDetails
          onToggle={(event) => setIsContactOpen(event.currentTarget.open)}
          row={row}
        />
      </td>

      {columns.map((migration, columnIndex) => (
        <td
          key={migration.id}
          style={{ ...tdStyle, ...rowStyle, ...getColumnGroupStyle(columnIndex, columns) }}
        >
          {showControls ? (
            <StatusControl
              disabled={!row.pinned && !migration.consumerReady && !isMigrationReadyForConsumers(migration.id)}
              repo={row}
              migration={migration}
              onStatusChange={onStatusChange}
              saveState={saveStateByKey[getStatusUpdateKey({ projectId: row.id, migration: migration.id })] || (pendingStatusKeys[getStatusUpdateKey({ projectId: row.id, migration: migration.id })] ? 'pending' : '')}
              status={row.migrations[migration.id]}
            />
          ) : (
            <StatusBadge
              status={row.migrations[migration.id]}
            />
          )}
        </td>
      ))}

    </tr>
  )
}

const StatusTrackerDemo = () => {
  const [group, setGroup] = useState('all')
  const [search, setSearch] = useState('')
  const [remainingOnly, setRemainingOnly] = useState(false)
  const visibleGroups = migrationGroups.filter(({ id }) => group === 'all' || id === group)
  const visibleColumns = visibleGroups.flatMap(({ columns }) => columns)

  const [pendingStatusUpdates, setPendingStatusUpdates] = useState(() => {
    const pendingUpdates = removePublishedStatusUpdates(readPendingStatusUpdates())

    writePendingStatusUpdates(pendingUpdates)

    return pendingUpdates
  })
  const [saveStateByKey, setSaveStateByKey] = useState({})
  const pendingStatusUpdatesByKey = useMemo(() => getLatestStatusUpdates(pendingStatusUpdates), [pendingStatusUpdates])
  const repositories = useMemo(() => getRepositories(pendingStatusUpdatesByKey), [pendingStatusUpdatesByKey])
  const pinnedRepositories = useMemo(() => repositories.filter((repo) => repo.pinned), [repositories])
  const consumerRepositories = useMemo(() => repositories.filter((repo) => !repo.pinned), [repositories])
  const visibleRepositories = consumerRepositories.filter((repo) => matchesMigrationSearch(repo, search) && (!remainingOnly || hasRemainingMigrationWork(repo, visibleColumns)))
  const staplesUiRepository = pinnedRepositories[0]
  const isMigrationReadyForConsumers = (migrationId) => staplesUiRepository?.migrations[migrationId] === 'completed'
  const rowSpans = useMemo(() => getRowSpans(visibleRepositories), [visibleRepositories])

  const updatePendingStatusUpdates = (updater) => {
    setPendingStatusUpdates((currentUpdates) => {
      const nextUpdates = updater(currentUpdates)

      writePendingStatusUpdates(nextUpdates)

      return nextUpdates
    })
  }

  const handleStatusChange = (repo, migrationId, statusId) => {
    const update = getStatusUpdate(repo, migrationId, statusId)
    const key = getStatusUpdateKey(update)

    setSaveStateByKey((currentSaveState) => ({
      ...currentSaveState,
      [key]: 'saving',
    }))
    updatePendingStatusUpdates((currentUpdates) => [...currentUpdates.filter((currentUpdate) => getStatusUpdateKey(currentUpdate) !== key), update])

    postStatusUpdate(update)
      .then(() => {
        setSaveStateByKey((currentSaveState) => ({
          ...currentSaveState,
          [key]: 'saved',
        }))
        window.setTimeout(() => {
          setSaveStateByKey((currentSaveState) => {
            const nextSaveState = { ...currentSaveState }

            delete nextSaveState[key]

            return nextSaveState
          })
        }, 2500)
      })
      .catch(() => {
        setSaveStateByKey((currentSaveState) => ({
          ...currentSaveState,
          [key]: 'failed',
        }))
      })
  }

  return (
    <GuidePage
      style={{ maxWidth: 'none' }}
    >
      <GuideHero>
        <a
          href={storybookRoutePaths.migrationOverview}
        >
          All migration guides
        </a>
        <h1>
          Migration progress
        </h1>
        <p>
          Focus on one migration area or compare all work. Library readiness stays pinned above consumer applications. Existing icon progress is preserved; the new detailed checkpoints start as Unknown.
        </p>
        <GuideNavigation
          aria-label="Migration tracker links"
        >
          <a
            href={storybookRoutePaths.iconImportsMigration}
          >
            Icon import guide
          </a>
          <a
            href={storybookRoutePaths.tokenMigrationOverview}
          >
            Token migration guide
          </a>
        </GuideNavigation>
      </GuideHero>
      <div
        role="group"
        aria-label="Migration area"
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}
      >
        {[{ id: 'all', label: 'All migrations' }, ...migrationGroups].map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={group === item.id}
            onClick={() => setGroup(item.id)}
            style={{ background: group === item.id ? '#1f2933' : '#fff', color: group === item.id ? '#fff' : '#1f2933', border: '1px solid #c7c9cc', borderRadius: 24, padding: '10px 16px', font: 'inherit', cursor: 'pointer' }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center', marginBottom: 16 }}
      >
        <label
          style={{ display: 'grid', gap: 6 }}
        >
          Find your application
          <input
            type="search"
            placeholder="Repository, domain, team lead, or email"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            style={{ padding: 10, font: 'inherit', width: 'min(380px, 75vw)', border: '1px solid #9aa3ad', borderRadius: 6 }}
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={remainingOnly}
            onChange={(event) => setRemainingOnly(event.target.checked)}
          />
          {' '}
          Only applications with remaining work
        </label>
      </div>
      <p
        aria-live="polite"
      >
        {visibleRepositories.length}
        {' '}
        of
        {' '}
        {consumerRepositories.length}
        {' '}
        applications shown. Library readiness is always visible.
      </p>
      <details
        style={{ marginBottom: 16 }}
      >
        <summary>
          Status legend
        </summary>
        <StatusLegend />
      </details>
      <details
        style={{ marginBottom: 20 }}
      >
        <summary>
          Maintainer tools: published status updates
        </summary>
        <SplunkStatusPull />
      </details>
      <div
        role="region"
        aria-label="Migration status table"
        // Keep this overflow region focusable so keyboard users can scroll the table.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        style={{
          maxHeight: '72vh',
          overflow: 'auto',
        }}
      >
        <table
          style={{
            width: '100%',
            borderCollapse: 'separate',
            borderSpacing: 0,
          }}
        >
          <thead>
            <tr>
              <th
                rowSpan={2}
                style={{
                  ...thStyle,
                  ...getStickyColumnStyle('domain', 6),
                }}
              >
                Domain
              </th>
              <th
                rowSpan={2}
                style={{
                  ...thStyle,
                  ...getStickyColumnStyle('repo', 6),
                }}
              >
                App / Library (Bitbucket)
              </th>
              {visibleGroups.map((item) => (
                <th
                  key={item.id}
                  scope={item.columns.length > 1 ? 'colgroup' : 'col'}
                  colSpan={item.columns.length}
                  rowSpan={item.columns.length > 1 ? 1 : 2}
                  style={{ ...thStyle, borderLeft: '2px solid #9aa3ad', height: 44, paddingLeft: 16, textAlign: 'left', whiteSpace: 'nowrap' }}
                >
                  {item.label}
                </th>
              ))}
            </tr>

            <tr>
              {visibleGroups.filter((item) => item.columns.length > 1).flatMap((item) => item.columns.map((migration) => (
                <th
                  key={migration.id}
                  scope="col"
                  style={{ ...subHeaderStyle, top: 44 }}
                >
                  {migration.columnLabel || migration.label}
                </th>
              )))}
            </tr>
          </thead>
          <tbody>
            {pinnedRepositories.map((row) => (
              <RepositoryRow
                columns={visibleColumns}
                key={`${row.domain}-${row.repo}`}
                isMigrationReadyForConsumers={isMigrationReadyForConsumers}
                onStatusChange={handleStatusChange}
                pendingStatusKeys={pendingStatusUpdatesByKey}
                row={row}
                saveStateByKey={saveStateByKey}
                showControls
              />
            ))}

            <tr>
              <SectionRowHeader>
                Migration documentation
              </SectionRowHeader>
              {visibleColumns.map((migration, columnIndex) => (
                <td
                  key={migration.id}
                  style={{ ...tdStyle, ...getColumnGroupStyle(columnIndex, visibleColumns) }}
                >
                  <MigrationLink
                    href={migration.documentationUrl}
                  >
                    {migration.documentationLabel}
                  </MigrationLink>
                </td>
              ))}
            </tr>

            <tr>
              <SectionRowHeader>
                All applications completed
              </SectionRowHeader>
              {visibleColumns.map((migration, columnIndex) => (
                <td
                  key={migration.id}
                  style={{ ...tdStyle, ...getColumnGroupStyle(columnIndex, visibleColumns) }}
                >
                  {getMigrationStats(consumerRepositories, migration.id)}
                </td>
              ))}
            </tr>

            <tr>
              <SectionRowHeader>
                Priority
              </SectionRowHeader>
              {visibleColumns.map((migration, columnIndex) => (
                <td
                  key={migration.id}
                  style={{ ...tdStyle, ...getColumnGroupStyle(columnIndex, visibleColumns) }}
                >
                  <InfoDisclosure
                    label={migration.priority}
                    ariaLabel={`Why ${migration.label} is ${migration.priority.toLowerCase()} priority`}
                    tooltip={getPriorityReason(migration)}
                  >
                    {getPriorityReason(migration)}
                  </InfoDisclosure>
                </td>
              ))}
            </tr>

            {visibleRepositories.map((row, index) => (
              <RepositoryRow
                columns={visibleColumns}
                key={`${row.domain}-${row.repo}`}
                index={index}
                isMigrationReadyForConsumers={isMigrationReadyForConsumers}
                onStatusChange={handleStatusChange}
                pendingStatusKeys={pendingStatusUpdatesByKey}
                row={row}
                rowSpans={rowSpans}
                saveStateByKey={saveStateByKey}
                showControls
              />
            ))}
          </tbody>
        </table>
      </div>
    </GuidePage>
  )
}

export const StatusTracker = (args) => (
  <StatusTrackerDemo
    {...args}
  />
)

export default {
  component: StatusTracker,
  parameters: {
    previewTabs: {
      'storybook/docs/panel': { hidden: true },
    },
  },
  title: 'Overview',
  tags: ['!autodocs', 'internal'],
}
