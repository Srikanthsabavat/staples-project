import React from 'react'
import styled from 'styled-components'
import { stagedVersionData, versionData } from '../release-notes/versions'
import { typography } from '../styles/fonts'
import { mixinBreakpoint } from '../styles/spacing'
import { ChangeCard } from './ChangeCard'

const CardContainer = styled.div`
  display: grid;
  padding: 0;
  grid-template-columns: 1fr 1fr;
  column-gap: 20px;
  row-gap: 20px;
  width: 100%;

  ${mixinBreakpoint('sm', 'grid-template-columns: 1fr;')}
`

const NotesSection = styled.section`
  margin-top: 18px;

  & + & {
    margin-top: 30px;
  }
`

const NotesHeader = styled.div`
  margin-bottom: 22px;
`

const NotesTitle = styled.h2`
  color: #1f2933;
  font-family: ${typography.type.motiva_medium};
  font-size: 20px;
  line-height: 1.25;
  margin: 0 0 6px;
`

const NotesDescription = styled.p`
  color: #5f6670;
  font-size: 14px;
  line-height: 1.45;
  margin: 0;
`

const EmptyNotes = styled.p`
  color: #5f6670;
  font-size: 14px;
  line-height: 1.5;
  margin: 0;
`

const isCurrentReleaseVersion = (version) => (
  version.version === 'STAGED' ||
  /-(alpha|beta)\.\d+$/i.test(version.version) ||
  version.type?.toLowerCase().includes('alpha') ||
  version.type?.toLowerCase().includes('beta')
)

const getReleaseYear = (releaseDate = '') => {
  const year = releaseDate.split('/').pop()

  if (!year || year === 'TBD') return 'Unscheduled'

  return year.length === 2 ? `20${year}` : year
}

const getSortableReleaseDate = (releaseDate = '') => {
  const match = String(releaseDate).match(/^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/)

  if (!match) return Number.POSITIVE_INFINITY

  const month = Number(match[1]) - 1
  const day = Number(match[2])
  const yearValue = Number(match[3])
  const year = yearValue < 100 ? 2000 + yearValue : yearValue

  return new Date(year, month, day).getTime()
}

const sortVersionsByNewestFirst = (firstVersion, secondVersion) => (
  getSortableReleaseDate(secondVersion.releaseDate) - getSortableReleaseDate(firstVersion.releaseDate)
)

const getCurrentReleaseVersions = () => {
  const activePrereleaseVersion = versionData
    .filter(isCurrentReleaseVersion)
    .sort(sortVersionsByNewestFirst)[0]

  return [
    ...stagedVersionData,
    ...(activePrereleaseVersion ? [activePrereleaseVersion] : []),
  ].sort(sortVersionsByNewestFirst)
}

const getChanges = (versions, componentId) => versions.flatMap(version => (
  version.changes.map((change, index) => ({ change, index })).reverse()
    .filter(item => item.change.componentId === componentId)
    .map(({ change, index }) => ({
      change,
      key: `${version.version}-${index}`,
      version: version.version,
    }))
))

const getChangeGroupsByYear = (versions, componentId) => versions.reduce((groups, version) => {
  const changes = getChanges([version], componentId)

  if (!changes.length) return groups

  const year = getReleaseYear(version.releaseDate)

  return {
    ...groups,
    [year]: [...(groups[year] || []), ...changes],
  }
}, {})

const ChangeGroup = ({ changes }) => (
  <CardContainer>
    {changes.map(({ change, key, version }) => (
      <ChangeCard
        key={key}
        data={change}
        version={version}
      />
    ))}
  </CardContainer>
)

export const ComponentChangeNotes = (props) => {
  const currentReleaseVersions = getCurrentReleaseVersions()
  const currentReleaseVersionIds = currentReleaseVersions.map(version => version.version)
  const publishedVersions = versionData.filter(version => !currentReleaseVersionIds.includes(version.version)).sort(sortVersionsByNewestFirst)
  const recentPublishedVersions = publishedVersions.slice(0, 4)
  const historicalVersions = publishedVersions.slice(4)
  const currentReleaseChanges = getChanges(currentReleaseVersions, props.id)
  const recentPublishedChanges = getChanges(recentPublishedVersions, props.id)
  const historicalChangeGroups = getChangeGroupsByYear(historicalVersions, props.id)
  const historicalChanges = Object.values(historicalChangeGroups).flat()
  const changes = [...currentReleaseChanges, ...recentPublishedChanges, ...historicalChanges]

  if (!changes.length) {
    return (
      <EmptyNotes>
        No component-specific change notes are linked yet.
      </EmptyNotes>
    )
  }

  return (
    <>
      {currentReleaseChanges.length > 0 && (
        <NotesSection>
          <NotesHeader>
            <NotesTitle>
              Current Release
            </NotesTitle>
            <NotesDescription>
              Staged and active prerelease notes for the current publish cycle.
            </NotesDescription>
          </NotesHeader>
          <ChangeGroup changes={currentReleaseChanges} />
        </NotesSection>
      )}
      {recentPublishedChanges.length > 0 && (
        <NotesSection>
          <NotesHeader>
            <NotesTitle>
              Recent Changes
            </NotesTitle>
            <NotesDescription>
              Published notes from the last four release entries.
            </NotesDescription>
          </NotesHeader>
          <ChangeGroup changes={recentPublishedChanges} />
        </NotesSection>
      )}
      {Object.entries(historicalChangeGroups).sort(([firstYear], [secondYear]) => secondYear.localeCompare(firstYear)).map(([year, yearChanges]) => (
        <NotesSection key={year}>
          <NotesHeader>
            <NotesTitle>
              {year}
            </NotesTitle>
            <NotesDescription>
              Previously published notes from {year}.
            </NotesDescription>
          </NotesHeader>
          <ChangeGroup changes={yearChanges} />
        </NotesSection>
      ))}
    </>
  )
}
