import styled from 'styled-components'
import { tokens } from '../../styles/tokens'

const FONT_SIZE = {
  lg: '14px',
  md: '12px',
  sm: '10px',
}

export const RatingWrapper = styled.div`
  display: inline-flex;
  align-items: baseline;
  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const StyledRatingLabel = styled.div`
  font-size: ${(props) => FONT_SIZE[props.size]};
  margin-right: 5px;
`

export const StyledReviewCount = styled.div`
  font-size: ${(props) => FONT_SIZE[props.size]};
  margin: 0 10px;
  cursor: ${(props) => (props.reviewCallback && props.noOfReviews !== 0 ? 'pointer' : 'initial')};
  text-decoration: ${(props) => (props.reviewCallback && props.noOfReviews !== 0 ? 'underline' : 'none')};
  color: ${tokens.color_black};
  &:hover {
    color: ${tokens.color_black};
  }
`

export const RatingStarWrapper = styled.div`
  display: flex;
  align-items: baseline;
`
export const RatingCaret = styled.div`
  margin-left: 5px;
  display: flex;
`

export const NoReviewsText = styled.div`
  font-size: ${(props) => FONT_SIZE[props.size]};
  color: ${tokens.color_gray_500};
`
