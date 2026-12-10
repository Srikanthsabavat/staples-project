import PropTypes from 'prop-types'
import React from 'react'
import { Link } from '../../Link/Link'
import { StyledDivider } from '../Breadcrumbs.styles'

// helper subcomponent for breadcrumb items that use link
export const LinkedItem = ({
  index = '',
  title = '',
  link = '',
  onClick = () => { },
}) => {
  return (
    <li
      data-sui
      key={index}
    >
      <Link
        onClick={onClick}
        href={link}
        size="sm"
        color="color_black"
        variant="secondary"
      >
        {title}
      </Link>
      {!Number.isNaN(parseInt(index, 10)) &&
        <StyledDivider aria-hidden="true">/</StyledDivider>
      }
    </li>
  )
}

LinkedItem.propTypes = {
  index: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  title: PropTypes.string,
  link: PropTypes.string,
  onClick: PropTypes.func,
}
