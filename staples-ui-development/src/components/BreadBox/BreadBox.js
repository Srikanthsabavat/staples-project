import PropTypes from 'prop-types'
import React, { useRef, useState } from 'react'
import CloseIcon from '../../icons/close'
import {
  BreadBoxWrapper,
  BreadBoxContent,
  Text,
  ClearAllText,
  IconWrapper,
  TextType,
  BreadBoxPill,
} from './BreadBox.styles'

export function BreadBox({
  data = [],
  handleOptionClick = () => {},
  clearAllHandler = () => {},
  id = '',
  customCSS = null,
  ariaLabel = '',
  height = 41,
  ...rest
}) {

  // declare a new state variable which we will set whose pill is active or not
  const [activePills, setActivePills] = useState({})
  const [deleteBreadBoxIndex, setDeleteBreadBoxIndex] = useState()

  // set references for using ADA
  const showMoreRef = useRef()
  const showLessRef = useRef()
  const focusedElementRef = useRef(null)
  const clearAllElementRef = useRef(null)

  // count total length of breaBoxData
  const totalLength = data.reduce(
    (count, current) => count + current.breadItems.length,
    0
  )

  // click event perform on every singe item and return value using handleOptionClick callback
  const onClickHandler = (e, item, type) => {
    if (handleOptionClick) {
      handleOptionClick(e, item.value, type, item.id)
      const currentBreadBox = data.find(item => item.type === type)
      const breadboxIndex = data.findIndex(item => item.type === type)
      setDeleteBreadBoxIndex(breadboxIndex)
      if (currentBreadBox) {
        const itemIndex = currentBreadBox.breadItems.findIndex(breadItem => breadItem.id === item.id)
        if (itemIndex === currentBreadBox.breadItems.length -1) {
          (breadboxIndex === data.length -1) ? setFocus(clearAllElementRef) : setFocus(focusedElementRef)
        }
      }
    }
  }

  const setFocus = (ref) => {
    if (ref && ref.current) {
      ref.current.focus()
    }
  }

  // click event perform on showMore button and show rest of the items
  const showMoreHandler = (index) => {
    // when we click show more button we set value as a true
    setActivePills({
      ...activePills,
      [index]: true,
    })

    setTimeout(() => {
      showLessRef.current.focus()
    }, 100)
  }

  // click event perform on showLess button and hide rest of the items
  const showLessHandler = (index) => {
    // when we click show less button we set value as a false
    setActivePills({
      ...activePills,
      [index]: false,
    })

    setTimeout(() => {
      showMoreRef.current.focus()
    }, 100)
  }

  return (
    <BreadBoxWrapper
      aria-label={ariaLabel}
      role="group"
      customCSS={customCSS}
      id={id}
      style={height ? { minHeight: `${height}px` } : {}}
      {...rest}
      data-sui
    >
      {data.map((items, itemsIndex) => {
        // here get the length of breadItems
        const breadItemLength = items.breadItems.length

        //deconstruct breadItems and type from data
        const { breadItems = [], type } = items

        return (
          <BreadBoxPill
            key={itemsIndex}
            length={breadItemLength}
          >
            <>
              {breadItems.map((item, index) => {
                // initially value set 2 and once condition true length will be set on showMore button click
                const breadItemMaxLength = activePills[itemsIndex]
                  ? breadItemLength
                  : MIN_NUMBER

                return (
                  <React.Fragment key={index}>
                    {
                      // here we show initally three items
                      index <= breadItemMaxLength && (
                        <>
                          <BreadBoxContent
                            onClick={(e) => onClickHandler(e, item, type)}
                            ref={(element) => {
                              if (index === 0 && (deleteBreadBoxIndex + 1) === itemsIndex) {
                                focusedElementRef.current = element
                              }
                            }}
                            aria-label={`item
                      ${index + 1} out of ${breadItemLength}, ${
                              item.ariaLabel
                            }, Remove item ${item.ariaLabel}`}
                          >
                            {index === 0 && type && (
                              <TextType>{type} : </TextType>
                            )}
                            <Text>{item.value}</Text>
                            <IconWrapper>
                              <CloseIcon
                                size={8}
                                color="color_gray_600"
                              />
                            </IconWrapper>
                          </BreadBoxContent>
                        </>
                      )
                    }

                    {index === breadItemLength - 1 && (
                      <>
                        {
                          // here check activePills false and undefined and index should be greater than two number
                          (!activePills[itemsIndex] ||
                            activePills[itemsIndex] === 'undefined') &&
                            index > MIN_NUMBER && (
                              <BreadBoxContent
                                type="button"
                                onClick={() => showMoreHandler(itemsIndex)}
                                aria-label="show more"
                                ref={showMoreRef}
                              >
                                <Text color="blue">{`+${
                                  breadItemLength - (MIN_NUMBER + 1)
                                }`}</Text>
                              </BreadBoxContent>
                            )
                        }

                        {
                          // here check activePills true and index should be greater than two number
                          activePills[itemsIndex] && index > MIN_NUMBER && (
                            <BreadBoxContent
                              type="button"
                              onClick={() => showLessHandler(itemsIndex)}
                              aria-label="show less"
                              ref={showLessRef}
                            >
                              <Text color="blue">Show less</Text>
                            </BreadBoxContent>
                          )
                        }
                      </>
                    )}
                  </React.Fragment>
                )
              })}
            </>
          </BreadBoxPill>
        )
      })}

      {
        // here total length will be one then clear text will not be appeared
        totalLength - 1 >= 1 && (
          <ClearAllText
            aria-label="Clear all applied filters"
            onClick={clearAllHandler}
            ref={(element) => {
              clearAllElementRef.current = element
            }}
          >
            Clear all
          </ClearAllText>
        )
      }
    </BreadBoxWrapper>
  )
}

/** Constants **/

const MIN_NUMBER = 2

BreadBox.propTypes = {
  data: PropTypes.array.isRequired,
  handleOptionClick: PropTypes.func,
  clearAllHandler: PropTypes.func,
  customCSS: PropTypes.string,
  id: PropTypes.string,
  ariaLabel: PropTypes.string,
  height: PropTypes.number,
}
