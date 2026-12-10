import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'
import { badgeColors } from './CustomBadgeColors'

export const StyledBadge = styled.div`
  display: inline-block;
  font-family: ${typography.type.motiva_medium};
  line-height: ${(props) => (props.size === 'sm' ? '16px' : '20px')};
  border-radius: 4px;
  font-size: ${(props) => (props.size === 'sm' ? '12px' : '14px')};
  padding: ${(props) => (props.size === 'sm' ? '2px 6px' : '4px 8px')};
  color: ${(props) =>
    props.badgeStyle === 'solid' && props.color === 'yellow'
      ? tokens[badgeColors['black']]
      : props.badgeStyle === 'solid' && props.color !== 'yellow'
        ? tokens[badgeColors['white']]
        : props.badgeStyle === 'outline' && props.color == 'yellow'
          ? tokens[badgeColors['black']]
          : tokens[badgeColors[props.color]]};
  border: 1px solid ${(props) => tokens[badgeColors[props.color]]};
  background-color: ${(props) =>
    props.badgeStyle === 'solid' ? tokens[badgeColors[props.color]] : tokens[badgeColors['white']]};
  margin: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  ${props => props.customCSS ? props.customCSS : ''};
`
