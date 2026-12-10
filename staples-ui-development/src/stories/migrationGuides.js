import { storybookRoutePaths } from './storybookRoutes'

export const migrationGuides = [
  {
    id: 'icons',
    title: 'Icons & logos',
    label: 'Smaller imports',
    description: 'Find each direct import, replace legacy icon props, and verify state changes and accessibility.',
    href: storybookRoutePaths.iconImportsMigration,
  },
  {
    id: 'tokens',
    title: 'Design tokens',
    label: 'Colors, type & elevation',
    description: 'Work through legacy colors, contextual tokens, typography, elevation, and the final review.',
    href: storybookRoutePaths.tokenMigrationOverview,
  },
  {
    id: 'fonts',
    title: 'Dynamic font files',
    label: 'Loading & rollout',
    description: 'Update font loading and check the rollout requirements before enabling it in your application.',
    href: storybookRoutePaths.dynamicFontFilesMigration,
  },
  {
    id: 'styledComponents',
    title: 'Component styling',
    label: 'Postponed',
    description: 'This migration is paused. Continue using the existing component styling and do not enable or test a rollout.',
    href: storybookRoutePaths.styledComponentsMigration,
  },
]
