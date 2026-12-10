import React from 'react'
import { GuidePage, GuideHero, GuideNavigation, GuideSection, MigrationCards } from '../doc-components/MigrationGuide'
import { storybookRoutePaths } from './storybookRoutes'

export const MigrationOverview = () => (
  <GuidePage>
    <GuideHero>
      <p>
        Upgrade your application
      </p>
      <h1>
        Migration guides
      </h1>
      <p>
        Choose one area, make a reviewable change, and track its rollout. Existing compatibility APIs remain available unless a guide explicitly identifies a breaking change.
      </p>
      <GuideNavigation
        aria-label="Migration tools"
      >
        <a
          href={storybookRoutePaths.overviewStatusTracker}
        >
          Track your application
        </a>
        <a
          href={storybookRoutePaths.staplesUiCliOverview}
        >
          Migration CLI
        </a>
        <a
          href={storybookRoutePaths.overviewReleases}
        >
          Release notes
        </a>
      </GuideNavigation>
    </GuideHero>
    <GuideSection
      aria-labelledby="migration-guides-heading"
    >
      <h2
        id="migration-guides-heading"
      >
        What are you migrating?
      </h2>
      <MigrationCards />
    </GuideSection>
    <GuideSection>
      <h2>
        A manageable upgrade path
      </h2>
      <ol>
        <li>
          <strong>
            Check readiness.
          </strong>
          {' '}
          Review your installed version and the library status in the tracker. Start with high-priority font work where it applies.
        </li>
        <li>
          <strong>
            Choose a focused change.
          </strong>
          {' '}
          Use the matching guide and migrate one feature or component at a time.
        </li>
        <li>
          <strong>
            Verify behavior.
          </strong>
          {' '}
          Check themes, responsive layout, keyboard interaction, accessible names, and your production bundle.
        </li>
        <li>
          <strong>
            Record progress.
          </strong>
          {' '}
          Update the relevant tracker subcolumn after development and QA. Mark unrelated work N/A.
        </li>
      </ol>
    </GuideSection>
  </GuidePage>
)

export default {
  title: 'Documentation/Migrations/Overview',
  component: MigrationOverview,
  tags: ['!autodocs', 'internal'],
}
