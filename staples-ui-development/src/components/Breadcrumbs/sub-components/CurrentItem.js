import PropTypes from 'prop-types'
import React from 'react'
import { Link } from '../../Link/Link'

// helper subcomponent for the current, unlinked item
export const CurrentItem = ({
  routes = [],
  index = '',
  title = '',
  isLastEleClickable = false,
  onClick = () => {},
  item = '',
  model = '',
}) => {
  const itemModel = () => {
    return (
      <>
        {item || model ? (
          <>
            {item ? <span>Item# : {item},</span> : null}&nbsp;
            {model ? <span>Model# : {model}</span> : null}
          </>
        ) : null}
      </>
    )
  }

  return (
    <li
      data-sui
      key={index}
      aria-current="page"
    >
      {
        <>
          {isLastEleClickable ? (
            <Link
              href={routes[routes.length - 1].link}
              size="sm"
              onClick={onClick}
              color="color_black"
              variant="secondary"
            >
              {title}
            </Link>
          ) : (
            title
          )}
          &nbsp;
          {itemModel()}
        </>
      }
    </li>
  )
}

CurrentItem.propTypes = {
  routes: PropTypes.arrayOf(PropTypes.object),
  index: PropTypes.string,
  title: PropTypes.string,
  isLastEleClickable: PropTypes.bool,
  onClick: PropTypes.func,
  item: PropTypes.string,
  model: PropTypes.string,
}