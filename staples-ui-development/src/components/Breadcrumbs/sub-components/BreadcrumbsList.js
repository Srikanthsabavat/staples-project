import PropTypes from 'prop-types'
import React from 'react'
import BackIcon from '../../../icons/back'
import { Link } from '../../Link/Link'
import {
  List,
  StyledBackItem,
  StyledMoreItem,
  StyledPipe,
} from '../Breadcrumbs.styles'
import { CurrentItem } from './CurrentItem'
import { LinkedItem } from './LinkedItem'

export const BreadcrumbsList = ({
  routes = [],
  breakpoint = 'lg',
  backBtnText = '',
  moreText = '',
  onClick = () => {},
  isLastEleClickable = false,
  moreTextURL = null,
  backBtnURL = null,
  backBtnOnClick = null,
}) => {
  const truncatedList = []
  return (
    <List
      data-sui
      breakpoint={breakpoint}
    >
      {/* Optional back button that is controlled with backBtnText prop*/}
      {routes.length > 1 && backBtnText !== '' && (
        <StyledBackItem>
          <BackIcon
            color="color_black"
            size={12}
          />
          <Link
            href={
              backBtnURL !== '' ? backBtnURL : routes[routes.length - 2].link
            }
            size="sm"
            color="color_black"
            variant="secondary"
            onClick={backBtnOnClick !== null ? backBtnOnClick : onClick}
          >
            {backBtnText}
          </Link>
          <StyledPipe aria-hidden="true">|</StyledPipe>
        </StyledBackItem>
      )}

      {/* First item in list will always appear (usually 'Home') */}
      <LinkedItem
        index="0"
        title={routes[0].title}
        link={routes[0].link}
        onClick={onClick}
      />

      {/* Based on truncation list and excluding first item and last item, adds linked items */}
      {routes
        ?.filter(
          (item, index) =>
            index !== 0 &&
            routes.length - 1 !== index &&
            !Object.values(truncatedList)?.some(
              (truncatedItem) => truncatedItem.title === item.title
            )
        )
        ?.map((item, index) => (
          <LinkedItem
            key={index}
            index={index}
            title={item.title}
            link={item.link}
            onClick={onClick}
          />
        ))
      }

      {/* Last item in list will always appear and be unlinked, except when isLastEleClickable is true */}
      <CurrentItem
        routes={routes}
        onClick={onClick}
        index={`${routes.length - 1}`}
        title={routes[routes.length - 1].title}
        isLastEleClickable={isLastEleClickable}
        item={routes[routes.length - 1].item}
        model={routes[routes.length - 1].model}
      />

      {/* Optional moreText that is controlled with moreText prop*/}
      {routes.length > 0 && moreText !== '' && (
        <StyledMoreItem>
          <StyledPipe aria-hidden="true">|</StyledPipe>
          <Link
            index={moreText}
            title={moreText}
            onClick={onClick}
            href={
              moreTextURL !== ''
                ? moreTextURL
                : routes[routes.length - 1].link
            }
            size="sm"
            color="color_black"
            variant="secondary"
          >
            {moreText}
          </Link>
        </StyledMoreItem>
      )}
    </List>
  )
}

BreadcrumbsList.propTypes = {
  routes: PropTypes.arrayOf(PropTypes.object),
  onClick: PropTypes.func,
  breakpoint: PropTypes.string,
  backBtnText: PropTypes.string,
  moreText: PropTypes.string,
  isLastEleClickable: PropTypes.bool,
  moreTextURL: PropTypes.string,
  backBtnURL: PropTypes.string,
  backBtnOnClick: PropTypes.func,
}
