/* eslint-disable no-else-return */
import PropTypes from 'prop-types'
import React from 'react'
import StarIcon from '../../icons/star'
import StarEmptyIcon from '../../icons/star-empty'
import { StackIcons } from '../Icon/StackIcons'
import { StarsContainer, Square } from './Stars.styles'

export function Stars({ rating = 0, size = 16, emptyStarBgColor = 'white' }) {
  const fullStars = Math.floor(rating)
  const starArr = []

  for (let i = 1; i <= fullStars; i++) {
    starArr.push(1)
  }
  // Adding 1s to the starArr array to represent full stars
  const simplifyPartialRating = (partialStar) => {
    if (partialStar >= 0 && partialStar <= 0.14) return 0
    else if (partialStar >= 0.15 && partialStar <= 0.34) return 0.37
    else if (partialStar >= 0.35 && partialStar <= 0.64) return 0.5
    else if (partialStar >= 0.65 && partialStar <= 0.84) return 0.68
    else return 100
  }
  if (rating < maxStar) {
    const partialStar = rating - fullStars

    // Calculate and add the partial star to the array as a decimal value
    if (partialStar > 0) {
      const partialStarRating = simplifyPartialRating(
        Number(partialStar.toFixed(2))
      )
      starArr.push(partialStarRating)
    }

    // Calculate and add the empty stars to the array as zeros
    const emptyStars = maxStar - starArr.length
    for (let i = 1; i <= emptyStars; i++) {
      starArr.push(0)
    }
  }

  return (
    <StarsContainer data-sui>
      {starArr.map((val, index) => {
        return (
          <Star
            key={index}
            size={size}
            percent={val * 100}
            emptyStarBgColor={emptyStarBgColor}
          />
        )
      })}
    </StarsContainer>
  )
}

function Star({
  size = 16,
  percent = 100,
  emptyStarBgColor = 'white',
}) {
  return (
    <StackIcons
      data-sui
      size={size}
    >
      <StarIcon
        color="color_yellow_600"
        size={size}
      />
      <Square
        size={size}
        percent={percent}
        emptyStarBgColor={emptyStarBgColor}
      />
      <StarEmptyIcon
        color="color_yellow_600"
        size={size}
      />
    </StackIcons>
  )
}

const maxStar = 5

Star.propTypes = {
  size: PropTypes.number,
  percent: PropTypes.number,
  emptyStarBgColor: PropTypes.string,
}

Stars.propTypes = {
  size: PropTypes.number,
  rating: PropTypes.number,
  emptyStarBgColor: PropTypes.string,
}
