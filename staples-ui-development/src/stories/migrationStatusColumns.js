import { getStorybookRoutePath } from './storybookRoutes'

export const getMigrationColumns = (migrations) => migrations.flatMap((migration) => (
  (migration.subColumns || [migration]).map((column) => ({
    ...column,
    groupId: migration.group || migration.id,
    groupLabel: migration.group === 'tokens' ? 'Design tokens' : migration.label,
    parentId: migration.subColumns ? migration.id : undefined,
    documentationLabel: column.documentationLabel || migration.documentationLabel,
    documentationUrl: getStorybookRoutePath(column.documentationRouteKey || column.documentationUrl || migration.documentationRouteKey || migration.documentationUrl),
    priority: column.priority || migration.priority,
    priorityReason: column.priorityReason || migration.priorityReason,
    consumerReady: column.consumerReady ?? migration.consumerReady ?? false,
    defaultStatus: column.defaultStatus || migration.defaultStatus,
  }))
))

export const getMigrationGroups = (columns) => columns.reduce((groups, column) => {
  const existing = groups.find(({ id }) => id === column.groupId)
  if (existing) existing.columns.push(column)
  else groups.push({ id: column.groupId, label: column.groupLabel, columns: [column] })
  return groups
}, [])

export const matchesMigrationSearch = (repo, search) => (
  [repo.domain, repo.repo, repo.lead, repo.email].some((value) => (value || '').toLowerCase().includes(search.trim().toLowerCase()))
)

export const hasRemainingMigrationWork = (repo, columns) => columns.some(({ id }) => !['completed', 'notApplicable'].includes(repo.migrations[id]))
