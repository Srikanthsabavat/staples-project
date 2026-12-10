import PropTypes from 'prop-types'
import React, { useState } from 'react'
import AddToListIcon from '../../icons/add-to-list'
import AddedToListColorIcon from '../../icons/added-to-list-color'
import ArrowDownIcon from '../../icons/arrow-down'
import ArrowUpIcon from '../../icons/arrow-up'
import EmailReadIcon from '../../icons/email-read'
import EmailScaledIcon from '../../icons/email-scaled'
import MiniCaretDownIcon from '../../icons/mini-caret-down'
import MiniCaretUpIcon from '../../icons/mini-caret-up'
import PauseIcon from '../../icons/pause'
import PlayIcon from '../../icons/play'
import ThumbsDownIcon from '../../icons/thumbs-down'
import ThumbsDownSelectedIcon from '../../icons/thumbs-down-selected'
import ThumbsUpIcon from '../../icons/thumbs-up'
import ThumbsUpSelectedIcon from '../../icons/thumbs-up-selected'
import ViewOffIcon from '../../icons/view-off'
import ViewOnIcon from '../../icons/view-on'
import { Icon } from './Icon'
import { Toggle } from './ToggleIcon.styles'

/** Component **/

export function ToggleIcon({
  children = null,
  customCSS = null,
  id = null,
  onClickHandler = () => {},
  /**
   * @deprecated Pass two direct icon elements as children instead.
   */
  name = null,
  namedStates = null,
  /**
   * @deprecated Configure size directly on each child icon instead.
   */
  size,
  /**
   * @deprecated Configure color directly on each child icon instead.
   */
  colors = null,
  /**
   * @deprecated Pass two direct icon elements as children instead.
   */
  icons,
  ...rest
}) {
  const [current, setCurrent] = useState(0)
  const [clickStates, setClickStates] = useState(null)
  const childIcons = React.Children.toArray(children)
  const resolvedSize = size ?? (!name ? childIcons[current]?.props.size : undefined) ?? 40
  const NamedIcon = !icons && name ? namedToggles[name]?.components[current] : null
  const iconName = icons ? icons[current] : namedToggles[name]?.icons[current]
  const iconColor = colors ? colors[current] : namedToggles[name]?.colors[current]

  const handleClick = () => {
    const newCurrent = current === 1 ? 0 : 1
    let newStates = ['0', '1'] //default named states
    setCurrent(newCurrent)

    // determine whether the states have been named before calling callback for the first time
    if (clickStates === null) {
      // named states coming from the prop
      if (namedStates) {
        newStates = namedStates
        // named states coming from using the name prop
      } else if (name) {
        newStates = namedToggles[name].namedStates
      }
      setClickStates(newStates)
      onClickHandler(newStates[newCurrent])
      // For every other case, clickStates will be set and should be used
    } else {
      onClickHandler(clickStates[newCurrent])
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleClick()
    }
  }

  return (
    // If the user has named the toggle rather than sending the icons as children
    <Toggle
      role="button"
      tabIndex="0"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      customCSS={customCSS}
      id={id}
      size={resolvedSize}
      {...rest}
      data-sui
    >
      {name ? (
        NamedIcon ? <NamedIcon
          color={iconColor}
          size={resolvedSize}
        /> : <Icon
          name={iconName}
          color={iconColor}
          size={resolvedSize}
        />
      ) : (
        childIcons[current]
      )}
    </Toggle>
  )
}

export const namedToggles = {
  email: {
    icons: ['email-scaled', 'email-read'],
    components: [EmailScaledIcon, EmailReadIcon],
    colors: ['color_icon_primary', 'color_icon_primary'],
    namedStates: ['unread', 'read'],
  },
  'sort-arrow': {
    icons: ['arrow-up', 'arrow-down'],
    components: [ArrowUpIcon, ArrowDownIcon],
    colors: ['color_icon_primary', 'color_icon_primary'],
    namedStates: ['desc', 'asc'],
  },
  'sort-chevron': {
    icons: ['mini-caret-up', 'mini-caret-down'],
    components: [MiniCaretUpIcon, MiniCaretDownIcon],
    colors: ['color_icon_primary', 'color_icon_primary'],
    namedStates: ['desc', 'asc'],
  },
  'add-to-list': {
    icons: ['add-to-list', 'added-to-list-color'],
    components: [AddToListIcon, AddedToListColorIcon],
    colors: ['color_icon_primary', 'color_icon_primary'],
    namedStates: ['not added', 'added'],
  },
  play: {
    icons: ['play', 'pause'],
    components: [PlayIcon, PauseIcon],
    colors: ['color_icon_primary', 'color_icon_primary'],
    namedStates: ['play', 'pause'],
  },
  view: {
    icons: ['view-on', 'view-off'],
    components: [ViewOnIcon, ViewOffIcon],
    colors: ['color_icon_primary', 'color_icon_primary'],
    namedStates: ['show', 'hide'],
  },
  'thumbs-up': {
    icons: ['thumbs-up', 'thumbs-up-selected'],
    components: [ThumbsUpIcon, ThumbsUpSelectedIcon],
    colors: ['color_icon_primary', 'color_blue_500'],
    namedStates: ['unselected', 'yes'],
  },
  'thumbs-down': {
    icons: ['thumbs-down', 'thumbs-down-selected'],
    components: [ThumbsDownIcon, ThumbsDownSelectedIcon],
    colors: ['color_icon_primary', 'color_blue_500'],
    namedStates: ['unselected', 'no'],
  },
}

/** Props **/

ToggleIcon.propTypes = {
  id: PropTypes.string,
  children: PropTypes.arrayOf(PropTypes.node),
  customCSS: PropTypes.string,
  /** @deprecated Pass two direct icon elements as children instead. */
  name: PropTypes.string,
  onClickHandler: PropTypes.func,
  namedStates: PropTypes.arrayOf(PropTypes.string),
  /** @deprecated Configure size directly on each child icon instead. */
  size: PropTypes.number,
  /** @deprecated Configure color directly on each child icon instead. */
  colors: PropTypes.arrayOf(PropTypes.string),
  /** @deprecated Pass two direct icon elements as children instead. */
  icons: PropTypes.arrayOf(PropTypes.string),
}
