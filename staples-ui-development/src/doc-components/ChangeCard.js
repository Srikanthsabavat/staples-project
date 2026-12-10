import React from 'react'
import styled from 'styled-components'
import { Link } from '../index'
import { changeTypes, getComponentById } from '../release-notes/versions'
import { typography } from '../styles/fonts'
import { tokens } from '../styles/tokens'
import { SpotlightIcon } from './StoryIcons'

/** Severity-driven colors */

const outlineColor = (change) => {
  if (change === changeTypes.breaking) return tokens.color_red_600
  if (change === changeTypes.caution) return tokens.color_yellow_500
  if (change === changeTypes.internal) return tokens.color_gray_500
  if (change === changeTypes.none || change === changeTypes.backwards) return tokens.color_green_600
  if (change === changeTypes.features) return tokens.color_blue_500
  return tokens.color_gray_400
}

const backgroundTint = (change) => {
  if (change === changeTypes.breaking) return tokens.color_white
  if (change === changeTypes.caution) return tokens.color_white
  if (change === changeTypes.internal) return tokens.color_white
  if (change === changeTypes.none || change === changeTypes.backwards) return tokens.color_white
  if (change === changeTypes.features) return tokens.color_white
  return tokens.color_white
}

const changeTypeDescriptions = {
  [changeTypes.none]: 'No consumer impact expected.',
  [changeTypes.backwards]: 'Backwards compatible. Validate as part of normal domain testing.',
  [changeTypes.internal]: 'Internal change. No consumer validation expected.',
  [changeTypes.caution]: 'Needs attention. Review carefully and validate relevant behavior in your domain.',
  [changeTypes.breaking]: 'Breaking change. Domain code changes may be required.',
  [changeTypes.features]: 'Feature update. New or expanded functionality.',
}

const asPeople = (people) => (Array.isArray(people) ? people : [people])

export const ChangeCardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  align-items: stretch;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

const Row = styled.div`
  flex-direction: row;
  display: flex;
  flex-wrap: wrap;
`

const CardType = styled.div`
  position: absolute;
  top: -12px;
  left: 14px;
  padding: 2px 10px;
  border-radius: 999px;
  color: ${tokens.color_black};
  font-family: ${typography.type.motiva_medium};
  background: ${props => backgroundTint(props.change)};
  font-size: 0.85rem;
  cursor: help;
  border: 1px solid ${props => outlineColor(props.change)};

  &:focus {
    outline: 2px solid ${tokens.color_blue_500};
    outline-offset: 2px;
  }
`

const Links = styled.div`
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 6px;
  min-width: 0;

  * {
    margin: 0;
    padding: 0;
  }
`

const Card = styled.div`
  border: 2px solid ${props => outlineColor(props.change)};
  border-radius: 10px;
  padding: 18px 15px 15px;
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: ${tokens.color_white};
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.2s ease, transform 0.2s ease;

  &:hover {
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }
`

const CardTitle = styled.div`
  font-size: 1.2em;
  font-family: ${typography.type.motiva_medium};
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-direction: row;
  gap: 12px;
`

const Title = styled.div`
  font-size: 1.2em;
  font-family: ${typography.type.motiva_medium};
`

const Summary = styled.div`
  padding: 6px 0 10px;
  line-height: 1.5;
`

const SpotlightSummary = styled.div`
  padding: 10px;
  z-index: 10;
  position: relative;
`

const CompTitle = styled.div`
  padding-right: 10px;
  flex: 1 1 auto;
  min-width: 0;
`

const Person = styled.div`
  padding-right: 10px;
  font-family: ${typography.type.motiva_medium};
`

const MetaRow = styled(Row)`
  gap: 6px;
  font-size: 0.95em;
`

const MetaGroup = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  min-width: 0;
`

const MetaSplitRow = styled(MetaRow)`
  width: 100%;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
`

const MetaLabel = styled.span`
  font-family: ${typography.type.motiva_medium};
`

const SpotlightCard = styled.div`
  border-radius: 10px;
  padding: 30px 10px 10px 30px;
  width: 100%;
  margin: 15px 0;
  position: relative;
  background: linear-gradient(
    160deg,
    ${tokens.color_white} 50%,
    ${tokens.color_gray_300} 85%,
    ${tokens.color_gray_500} 100%
  );
`

const SoonCard = styled.div`
  border-radius: 10px;
  padding: 10px 15px;
  background: ${tokens.color_navy_100};
  width: 100%;
  margin: 15px 0;
`

const SpotlightIconContainer = styled.div`
  height: 80px;
  width: 80px;
  position: absolute;
  top: -17px;
  left: -14px;
  transform: rotate(30deg);
  z-index: 10;
`

const getComponentName = id => {
  if (Array.isArray(id)) {
    let str = ''
    for (let i = 0; i < id.length; i++) {
      str = str.concat(getComponentById(id[i]).name).concat(', ')
    }
    return str.slice(0, -2)
  }
  return getComponentById(id).name
}

export const ChangeCard = (props) => {
  const label = props.data.change
    ? `${props.data.type} - ${props.data.change}`
    : `${props.data.type}`

  const tooltipText = props.data.change
    ? changeTypeDescriptions[props.data.change] || label
    : label

  return (
    <Card change={props.data.change}>
      <CardType
        change={props.data.change}
        tabIndex="0"
        title={tooltipText}
        aria-label={`${label}. ${tooltipText}`}
      >
        {props.version
          ? `version ${props.version}`
          : label}
      </CardType>

      <CardTitle>
        <CompTitle>{getComponentName(props.data.componentId)}</CompTitle>
        <Links>
          {props.data.jira?.map((item, index) => (
            <Link
              key={index}
              target="_blank"
              href={`https://jiraent.staples.com/browse/${item}`}
            >
              {item}
            </Link>
          ))}
        </Links>
      </CardTitle>

      <Row>
        {props.data.summary ? (
          <Summary>{props.data.summary}</Summary>
        ) : null}
      </Row>

      <Row>
        {(props.data.requestor || props.data.developer) ? (
          <MetaSplitRow>
            {props.data.requestor ? (
              <MetaGroup>
                <MetaLabel>Requested by:</MetaLabel>
                {asPeople(props.data.requestor).map((person, index) => (
                  <Person key={index}>{person}</Person>
                ))}
              </MetaGroup>
            ) : (
              <div />
            )}

            {props.data.developer ? (
              <MetaGroup>
                <MetaLabel>Developed by:</MetaLabel>
                {asPeople(props.data.developer).map((person, index) => (
                  <Person key={index}>{person}</Person>
                ))}
              </MetaGroup>
            ) : null}
          </MetaSplitRow>
        ) : null}
      </Row>
    </Card>
  )
}

export const ComingSoon = (props) => (
  <SoonCard>
    <Title>Coming Soon</Title>
    <Summary>{props.summary}</Summary>
  </SoonCard>
)

export const Spotlight = (props) => (
  <SpotlightCard>
    <SpotlightIconContainer>
      <SpotlightIcon />
    </SpotlightIconContainer>
    <SpotlightSummary>
      <Title>Spotlight on {props.subject}</Title>
      {props.summary}
    </SpotlightSummary>
  </SpotlightCard>
)
