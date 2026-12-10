import PropTypes from 'prop-types'
import React, { useState } from 'react'
import CaretDownIcon from '../../icons/caret_down'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import { Popover } from '../Popover/Popover'
import {
  RatingWrapper,
  StyledRatingLabel,
  StyledReviewCount,
  RatingStarWrapper,
  RatingCaret,
  NoReviewsText,
} from './Rating.styles'
import { Stars } from './Stars'

export function Rating({
  rating = 0,
  size = 'md',
  reviewCallback = null,
  showLabel = false,
  position = 'top',
  ratingTooltipContent = null,
  id = '',
  reviewAriaLabel = '',
  noOfReviews = null,
  customCSS = null,
  showCaret = true,
  tooltipMinWidth = 0,
  reviewsText = '',
  reviewsURL = '',
  tabIndex = 0,
  showPopover = true,
  emptyStarBgColor = 'white',
  ...props
}) {

  const [openModalToolTip, setOpenModalToolTip] = useState(false)
  const starSize = size === 'lg' ? 16 : size === 'md' ? 12 : 10

  const RatingLabel = () =>
    showLabel && <StyledRatingLabel
      size={size}
      {...props}
    >{rating}</StyledRatingLabel>

  const onClickReviewHandler = (e) => {
    if (
      e &&
      (e.type === 'click' || (e.type === 'keydown' && getEventKey(e) === CANON_TO_EVENT_KEY.enter))
    ) {
      if (reviewCallback) {
        reviewCallback(e)
      }
    }
  }

  const toggleHandler = (e) => {
    if (e && ((e.type === 'keydown' && getEventKey(e) === CANON_TO_EVENT_KEY.enter) || getEventKey(e) === CANON_TO_EVENT_KEY.space)) {
      setOpenModalToolTip(!openModalToolTip)
    }
  }

  const ratingAriaLAbel = `Rating ${rating} stars, ${
    openModalToolTip ? 'expanded' : 'collapsed'
  }, button, rating details`

  const ReviewCount = () => (
    <StyledReviewCount
      size={size}
      reviewCallback={reviewCallback}
      noOfReviews={noOfReviews}
      as={noOfReviews !== 0 ? 'a' : 'div'}
      role={reviewCallback && noOfReviews !== 0 ? 'link' : 'text'}
      tabIndex={reviewCallback && noOfReviews !== 0 ? '0' : '-1'}
      aria-label={
        reviewAriaLabel || `Link, ${noOfReviews} Reviews, Navigate to details`
      }
      {...(reviewsURL && {
        href: reviewsURL,
      })}
      {...(reviewCallback && {
        onClick: onClickReviewHandler,
        onKeyDown: onClickReviewHandler,
      })}
      data-sui
    >
      {noOfReviews} {reviewsText}
    </StyledReviewCount>
  )
  const heights = {
    lg: 22,
    md: 18,
    sm: 16,
  }[size]

  return (
    <RatingWrapper
      id={id}
      customCSS={customCSS}
      style={{ height: `${heights}px` }}
      showPopover={showPopover}
      {...props}
      data-sui
    >
      {rating === 0 ? (
        <NoReviewsText size={size}>No reviews yet</NoReviewsText>
      ) : (
        <>
          {ratingTooltipContent && showPopover ? (
            <Popover
              position={position}
              openModal={openModalToolTip}
              ariaLabel={`Rating tooltip: ${rating} stars`}
              id={`rating_popover_${id}`}
              backgroundColor="color_blue_500"
              minWidth={tooltipMinWidth}
              onHoverPopover
              triggerElement={
                <RatingStarWrapper
                  tabIndex={tabIndex}
                  role="button"
                  onKeyDown={toggleHandler}
                  aria-label={ratingAriaLAbel}
                >
                  <RatingLabel />
                  <Stars
                    size={starSize}
                    rating={rating}
                    emptyStarBgColor={emptyStarBgColor}
                  />
                  {showCaret && (
                    <RatingCaret>
                      <CaretDownIcon
                        size={12}
                        color="color_gray_400"
                      />
                    </RatingCaret>
                  )}
                </RatingStarWrapper>
              }
            >
              {ratingTooltipContent}
            </Popover>
          ) : (
            <>
              <RatingLabel />
              <Stars
                size={starSize}
                rating={rating}
                emptyStarBgColor={emptyStarBgColor}
              />
            </>
          )}
          {noOfReviews !== null ? <ReviewCount /> : null}
        </>
      )}
    </RatingWrapper>
  )
}


Rating.propTypes = {
  // eslint-disable-next-line consistent-return
  rating: (props, propName, componentName) => {
    if (props[propName] < 0 || props[propName] > 5) {
      return new Error(
        `Invalid prop \`${propName}\` supplied to` +
          ` \`${componentName}\`. Value must be between 0 and 5.`
      )
    }
  },
  size: PropTypes.oneOf(['lg', 'md', 'sm']),
  reviewCallback: PropTypes.func,
  showLabel: PropTypes.bool,
  position: PropTypes.oneOf(['top', 'bottom', 'left', 'right']),
  ratingTooltipContent: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  id: PropTypes.string,
  reviewAriaLabel: PropTypes.string,
  noOfReviews: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  tooltipMinWidth: PropTypes.number,
  customCSS: PropTypes.string,
  showCaret: PropTypes.bool,
  reviewsText: PropTypes.string,
  reviewsURL: PropTypes.string,
  tabIndex: PropTypes.number,
  showPopover: PropTypes.bool,
  emptyStarBgColor : PropTypes.string,
}
