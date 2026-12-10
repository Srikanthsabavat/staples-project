import { useMemo, useState } from 'react'
import React from 'react'
import styled from 'styled-components'
import { Page } from '../doc-components'
import { ChangeCard, Spotlight, ComingSoon } from '../doc-components/ChangeCard'
import { VersionIcon, ReleaseIcon } from '../doc-components/StoryIcons'
import AddOnsIcon from '../icons/add-ons'
import CircleIcon from '../icons/circle'
import DesignToolIcon from '../icons/design-tool'
import ErrorSquareIcon from '../icons/error-square'
import PositiveCheckIcon from '../icons/positive-check'
import WarningTriangleFilledIcon from '../icons/warning-triangle-filled'
import { Dropdown } from '../index'
import { versionData, getComponentById, changeTypes } from '../release-notes/versions'
import { typography } from '../styles/fonts'
import { mixinBreakpoint } from '../styles/spacing'
import { tokens } from '../styles/tokens'

const Centered = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  padding: 8px 0 40px;
`

const Row = styled.div`
  align-items: stretch;
  justify-content: center;
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 16px;
`

const Logo = styled.img`
  height: 54px;
  margin-bottom: 8px;
`

const Header = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  text-align: center;
  margin: 8px 0 20px;
`

const HeaderTitle = styled.h2`
  margin: 0;
`

const HeaderDescription = styled.div`
  max-width: 820px;
  margin-top: 12px;
  color: ${tokens.color_gray_700};
  line-height: 1.6;
  font-size: 1rem;
`

const Highlight = styled.div`
  font-family: ${typography.type.motiva_bold};
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-radius: 14px;
  background: ${tokens.color_white};
  border: 1px solid ${tokens.color_gray_300};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  min-height: 60px;
`

const MetaRow = styled(Row)`
  margin-bottom: 8px;
`

const IconWrapper = styled.div`
  height: ${(props) => (props.size === 'sm' ? '24px' : '100px')};
  width: ${(props) => (props.size === 'sm' ? '24px' : '100px')};
  min-width: ${(props) => (props.size === 'sm' ? '24px' : '100px')};
  fill: ${tokens.color_red_600};
  display: inline-flex;
  align-items: center;
  justify-content: center;
`

const Red = styled.span`
  color: ${tokens.color_red_600};
`

const AlertSection = styled.div`
  width: 100%;
  text-align: center;
  margin-top: 40px;
`

const Alert = styled.h2`
  color: ${tokens.color_red_600};
  padding: 0 0 12px 0;
  margin: 0;
`

const AlertText = styled.p`
  margin: 0 auto;
  max-width: 920px;
  line-height: 1.6;
`

const SectionHeader = styled.div`
  width: 100%;
  text-align: left;
  margin: 0 0 16px;
`

const SectionTitle = styled.h3`
  margin: 0;
  font-family: ${typography.type.motiva_bold};
  font-size: 1.2rem;
  color: ${tokens.color_gray_900};
`

const SectionSubtext = styled.div`
  margin-top: 6px;
  color: ${tokens.color_gray_700};
  line-height: 1.5;
`

const CardSection = styled.div`
  width: 100%;
  margin-top: 28px;
  padding: 24px;
  border-radius: 20px;
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_gray_300};

  ${mixinBreakpoint('sm', 'padding: 16px;')}
`

const CardContainer = styled.div`
  display: grid;
  padding: 0;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: 20px;
  row-gap: 20px;
  width: 100%;
  align-items: stretch;

  ${mixinBreakpoint('md', 'grid-template-columns: 1fr 1fr;')}
  ${mixinBreakpoint('sm', 'grid-template-columns: 1fr;')}
`

const SecondarySection = styled.div`
  width: 100%;
  margin-top: 24px;
`

const SecondaryRow = styled(Row)`
  justify-content: flex-start;
`

const TypeText = styled.div`
  font-size: 1.6rem;
  line-height: 1.2;
  font-family: ${typography.type.motiva_bold};
`

const MetaText = styled.span`
  color: ${tokens.color_gray_900};
  display: inline-flex;
  flex-wrap: wrap;
  gap: 2px 6px;
  line-height: 1.4;
`

const MetaLabel = styled.span`
  color: ${tokens.color_gray_700};
`

const MetaValue = styled.span`
  color: ${tokens.color_gray_900};
`

const FilterSection = styled.div`
  width: 100%;
  margin: 0 0 20px;
`

const FilterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`

const FilterGroup = styled.div`
  margin-top: 16px;
`

const FilterGroupTitle = styled.div`
  margin-bottom: 8px;
  color: ${tokens.color_gray_700};
  font-family: ${typography.type.motiva_bold};
  font-size: 0.875rem;
`

const FilterButton = styled.button`
  appearance: none;
  border: 1px solid
    ${(props) => {
      if (props.active) return tokens.color_blue_500
      if (props.highlighted) return tokens.color_yellow_500
      return tokens.color_gray_300
    }};
  background: ${(props) => {
    if (props.active) return tokens.color_blue_500
    if (props.highlighted) return tokens.color_yellow_100
    return tokens.color_white
  }};
  color: ${(props) => (props.active ? tokens.color_white : tokens.color_gray_900)};
  border-radius: 999px;
  padding: 10px 14px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  opacity: ${(props) => (props.muted ? 0.58 : 1)};
  transition: all 0.2s ease;

  &:hover {
    border-color: ${tokens.color_blue_500};
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  }

  &:focus-visible {
    outline: 2px solid ${tokens.color_blue_500};
    outline-offset: 2px;
  }
`

const FilterIconWrap = styled.span`
  width: 22px;
  height: 22px;
  min-width: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-left: 2px;
`

const FilterLabel = styled.span`
  font-family: ${typography.type.motiva_bold};
`

const FilterCount = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 8px;
  border-radius: 999px;
  background: ${(props) => {
    if (props.active) return 'rgba(255, 255, 255, 0.18)'
    if (props.highlighted) return tokens.color_yellow_300
    return tokens.color_gray_200
  }};
  color: ${(props) => (props.active ? tokens.color_white : tokens.color_gray_900)};
  font-size: 0.875rem;
  line-height: 1;
`

const EmptyState = styled.div`
  width: 100%;
  padding: 32px 16px;
  text-align: center;
  color: ${tokens.color_gray_700};
  background: ${tokens.color_white};
  border: 1px dashed ${tokens.color_gray_400};
  border-radius: 12px;
`

const isUpcomingPublishType = (type = '') => {
  const normalizedType = String(type).toLowerCase()
  return normalizedType.includes('upcoming publish')
}

const getComponentName = (componentId) => {
  if (Array.isArray(componentId)) {
    let str = ''
    for (let i = 0; i < componentId.length; i++) {
      str = str.concat(getComponentById(componentId[i]).name).concat(', ')
    }
    return str.slice(0, -2)
  }

  return getComponentById(componentId).name
}

const getFilterIcon = (change) => {
  if (change === changeTypes.breaking) return ErrorSquareIcon
  if (change === changeTypes.caution) return WarningTriangleFilledIcon
  if (change === changeTypes.internal) return DesignToolIcon
  if (change === changeTypes.features) return AddOnsIcon
  if (change === changeTypes.none) return PositiveCheckIcon
  if (change === changeTypes.backwards) return PositiveCheckIcon
  return CircleIcon
}

const getFilterIconColor = (change, isActive) => {
  if (isActive) return 'color_white'

  if (change === changeTypes.breaking) return 'color_red_600'
  if (change === changeTypes.caution) return 'color_yellow_600'
  if (change === changeTypes.internal) return 'color_gray_600'
  if (change === changeTypes.features) return 'color_blue_500'
  if (change === changeTypes.none) return 'color_green_600'
  if (change === changeTypes.backwards) return 'color_green_600'
  return 'color_gray_500'
}

const getFilterIconLabel = (change) => {
  if (change === changeTypes.breaking) return 'Breaking change'
  if (change === changeTypes.caution) return 'Needs attention'
  if (change === changeTypes.internal) return 'Internal change'
  if (change === changeTypes.features) return 'Feature change'
  if (change === changeTypes.none) return 'No impact change'
  if (change === changeTypes.backwards) return 'Backwards compatible change'
  return 'Change'
}

const getChangePriority = (change) => {
  if (change === changeTypes.breaking) return 5
  if (change === changeTypes.caution) return 4
  if (change === changeTypes.features) return 3
  if (change === changeTypes.backwards) return 2
  if (change === changeTypes.none) return 1
  if (change === changeTypes.internal) return 0
  return 0
}

const releasedVersions = versionData.filter((item) => item.released)
const defaultVersion = releasedVersions[0].version

const getInitialVersion = () => {
  const queryVersion = new URLSearchParams(window.location.search).get('version')
  return releasedVersions.some((item) => item.version === queryVersion) ? queryVersion : defaultVersion
}

const ReleasesDemo = () => {
  const [version, setVersion] = useState(getInitialVersion)
  const [selectedComponentFilter, setSelectedComponentFilter] = useState('')
  const [selectedChangeFilter, setSelectedChangeFilter] = useState('')

  const currVersionData = versionData.filter((item) => item.version === version)
  const currentVersion = currVersionData[0]
  const selectedVersion = versionData.filter((item) => item.version === version && item.released)[0]
  const selectedVersionAll = versionData.filter((item) => item.version === version)[0]

  const useDescriptionInTitle = isUpcomingPublishType(currentVersion.type)
  const titleText = useDescriptionInTitle ? `${version} version for ${currentVersion.description}` : `${version} version for ${currentVersion.type}`

  const standardChanges = selectedVersion.changes.filter((item) => item.type !== 'soon' && item.type !== 'spotlight')
  const secondaryChanges = selectedVersion.changes.filter((item) => item.type === 'soon' || item.type === 'spotlight')

  const changeFilters = useMemo(() => {
    const changeOrder = [changeTypes.breaking, changeTypes.caution, changeTypes.backwards, changeTypes.none, changeTypes.internal]

    return [
      {
        label: 'All impact',
        value: '',
        count: standardChanges.length,
        change: '',
      },
      ...changeOrder
        .map((change) => ({
          label: change,
          value: change,
          count: standardChanges.filter((item) => item.change === change).length,
          change,
        }))
        .filter((item) => item.count > 0),
    ]
  }, [standardChanges])

  const componentFilters = useMemo(() => {
    const grouped = standardChanges.reduce((acc, item) => {
      const componentName = getComponentName(item.componentId)

      if (!acc[componentName]) {
        acc[componentName] = {
          label: componentName,
          count: 0,
          changeCounts: {},
          change: item.change,
        }
      }

      acc[componentName].count += 1
      acc[componentName].changeCounts[item.change] = (acc[componentName].changeCounts[item.change] || 0) + 1

      if (getChangePriority(item.change) > getChangePriority(acc[componentName].change)) {
        acc[componentName].change = item.change
      }

      return acc
    }, {})

    return Object.values(grouped).sort((a, b) => a.label.localeCompare(b.label))
  }, [standardChanges])

  const filteredStandardChanges = standardChanges.filter((item) => {
    const matchesComponent = selectedComponentFilter ? getComponentName(item.componentId) === selectedComponentFilter : true
    const matchesChange = selectedChangeFilter ? item.change === selectedChangeFilter : true

    return matchesComponent && matchesChange
  })

  const handleVersionChange = (e, selected) => {
    setVersion(selected)
    setSelectedComponentFilter('')
    setSelectedChangeFilter('')

    const url = new URL(window.location.href)
    url.searchParams.set('version', selected)
    window.history.replaceState(window.history.state, '', url)
  }

  const handleFilterClick = (label) => {
    setSelectedChangeFilter('')
    setSelectedComponentFilter((currentValue) => (currentValue === label ? '' : label))
  }

  const handleChangeFilterClick = (change) => {
    setSelectedComponentFilter('')
    setSelectedChangeFilter((currentValue) => (currentValue === change ? '' : change))
  }

  return (
    <Page>
      <Centered>
        <Logo
          src="staples_ui_logo_lg.png"
          alt="Staples UI Logo"
        />

        <Header>
          <Red>
            <HeaderTitle>
              <TypeText>
                {titleText}
              </TypeText>
            </HeaderTitle>
          </Red>
          {!useDescriptionInTitle ? <HeaderDescription>
            {currentVersion.description}
          </HeaderDescription> : null}
        </Header>

        <MetaRow>
          <Highlight>
            <IconWrapper
              size="sm"
            >
              <VersionIcon />
            </IconWrapper>
            <Dropdown
              defaultValue={version}
              options={releasedVersions.map((item) => item.version)}
              onChange={handleVersionChange}
            />
          </Highlight>

          <Highlight>
            <IconWrapper
              size="sm"
            >
              <ReleaseIcon />
            </IconWrapper>
            <MetaText>
              <MetaLabel>
                Released
              </MetaLabel>
              <MetaValue>
                {currentVersion.releaseDate}
              </MetaValue>
            </MetaText>
          </Highlight>

        </MetaRow>

        <CardSection>
          {componentFilters.length > 0 ? (
            <FilterSection>
              <FilterGroup>
                <FilterGroupTitle>
                  Impact
                </FilterGroupTitle>
                <FilterRow>
                  {changeFilters.map((filterItem) => {
                    const isActive = selectedChangeFilter === filterItem.value
                    const FilterIcon = getFilterIcon(filterItem.change)

                    return (
                      <FilterButton
                        key={filterItem.label}
                        type="button"
                        active={isActive}
                        aria-pressed={isActive}
                        onClick={() => handleChangeFilterClick(filterItem.value)}
                      >
                        <FilterCount
                          active={isActive}
                        >
                          {filterItem.count}
                        </FilterCount>
                        <FilterLabel>
                          {filterItem.label}
                        </FilterLabel>
                        {filterItem.change ? (
                          <FilterIconWrap
                            aria-hidden="true"
                            title={getFilterIconLabel(filterItem.change)}
                          >
                            <FilterIcon
                              size={16}
                              color={getFilterIconColor(filterItem.change, isActive)}
                            />
                          </FilterIconWrap>
                        ) : null}
                      </FilterButton>
                    )
                  })}
                </FilterRow>
              </FilterGroup>

              <FilterGroup>
                <FilterGroupTitle>
                  Component
                </FilterGroupTitle>
                <FilterRow>
                  {componentFilters.map((filterItem) => {
                    const isActive = selectedComponentFilter === filterItem.label
                    const highlightedCount = selectedChangeFilter ? filterItem.changeCounts[selectedChangeFilter] || 0 : 0
                    const isHighlighted = selectedChangeFilter && highlightedCount > 0
                    const isMuted = selectedChangeFilter && highlightedCount === 0
                    const count = selectedChangeFilter ? highlightedCount : filterItem.count
                    const FilterIcon = getFilterIcon(selectedChangeFilter || filterItem.change)

                    return (
                      <FilterButton
                        key={filterItem.label}
                        type="button"
                        active={isActive}
                        highlighted={isHighlighted}
                        muted={isMuted}
                        aria-pressed={isActive}
                        onClick={() => handleFilterClick(filterItem.label)}
                      >
                        <FilterCount
                          active={isActive}
                          highlighted={isHighlighted}
                        >
                          {count}
                        </FilterCount>
                        <FilterLabel>
                          {filterItem.label}
                        </FilterLabel>
                        <FilterIconWrap
                          aria-hidden="true"
                          title={getFilterIconLabel(selectedChangeFilter || filterItem.change)}
                        >
                          <FilterIcon
                            size={16}
                            color={getFilterIconColor(selectedChangeFilter || filterItem.change, isActive)}
                          />
                        </FilterIconWrap>
                      </FilterButton>
                    )
                  })}
                </FilterRow>
              </FilterGroup>
            </FilterSection>
          ) : null}

          {filteredStandardChanges.length > 0 ? (
            <CardContainer>
              {filteredStandardChanges.map((item, index) => (
                <ChangeCard
                  data={item}
                  key={index}
                />
              ))}
            </CardContainer>
          ) : (
            <EmptyState>
              No release notes match the selected filters.
            </EmptyState>
          )}
        </CardSection>

        {secondaryChanges.length > 0 ? (
          <SecondarySection>
            <SectionHeader>
              <SectionTitle>
                Additional highlights
              </SectionTitle>
              <SectionSubtext>
                Upcoming items and featured callouts related to this release.
              </SectionSubtext>
            </SectionHeader>

            <SecondaryRow>
              {secondaryChanges.map((item, index) =>
                item.type === 'soon' ? (
                  <ComingSoon
                    key={index}
                    summary={item.summary}
                  />
                ) : item.type === 'spotlight' ? (
                  <Spotlight
                    key={index}
                    summary={item.summary}
                    subject={item.subject}
                  />
                ) : null
              )}
            </SecondaryRow>
          </SecondarySection>
        ) : null}

        {currentVersion.breakingChanges?.length > 0 ? (
          <>
            <AlertSection>
              <Alert>
                Upcoming Breaking Changes
              </Alert>
              <AlertText>
                Please use
                {' '}
                <Red>
                  beta version
                  {selectedVersionAll?.breakingBeta}
                </Red>
                {' '}
                to update the following components in your code. Without code changes these upcoming changes may have broken functionality.
              </AlertText>
            </AlertSection>

            <CardSection>
              <SectionHeader>
                <SectionTitle>
                  Prepare before the next release
                </SectionTitle>
                <SectionSubtext>
                  These changes need attention early so your domain is ready before rollout.
                </SectionSubtext>
              </SectionHeader>

              <CardContainer>
                {selectedVersionAll.breakingChanges.map((item, index) => (
                  <ChangeCard
                    data={item}
                    key={index}
                  />
                ))}
              </CardContainer>
            </CardSection>
          </>
        ) : null}
      </Centered>
    </Page>
  )
}

export const Releases = (args) => (
  <ReleasesDemo
    {...args}
  />
)

export default {
  component: Releases,
  title: 'Overview',
  tags: ['!autodocs', 'internal'],
}
