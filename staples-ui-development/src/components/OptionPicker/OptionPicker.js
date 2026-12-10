import PropTypes from 'prop-types'
import React, {
  createContext,
  useContext,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
  useEffect,
  useCallback,
  useId,
} from 'react'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import { ErrorMessage } from '../ErrorMessage/ErrorMessage'
import {
  StyledOptionLabel,
  StyledOptionPicker,
  StyledOptionsListItem,
  StyledOptionsListLabel,
  UnavailableStrikeStyles,
  VisuallyHidden,
} from './OptionPicker.styles'

/**
 * Local keyboard hook using a subscription-based model.
 * - `itemsMeta` is a map of optionId -> { optionId, isDisabled }
 * - `optRef` is a map of optionId -> DOM node
 */
function useCustomKeypress({ itemsMeta, clickHandler, optRef }) {
  const getSortedOptionIds = useCallback(() => {
    return Object.keys(itemsMeta)
      .map((id) => Number(id))
      .filter((id) => !Number.isNaN(id))
      .sort((a, b) => a - b)
  }, [itemsMeta])

  const isOptionDisabled = useCallback(
    (optionId) => {
      const meta = itemsMeta[optionId]
      return !!meta?.isDisabled
    },
    [itemsMeta]
  )

  const getNextEnabledId = useCallback(
    (startId, direction) => {
      const ids = getSortedOptionIds()
      if (!ids.length) return null

      const startIndex = ids.indexOf(startId)
      if (startIndex === -1) {
        const firstEnabled = ids.find((id) => !isOptionDisabled(id))
        return firstEnabled ?? null
      }

      const len = ids.length
      let idx = startIndex

      for (let i = 0; i < len; i += 1) {
        idx += direction

        if (idx >= len) {
          idx = 0
        } else if (idx < 0) {
          idx = len - 1
        }

        const candidateId = ids[idx]
        if (!isOptionDisabled(candidateId)) {
          return candidateId
        }
      }

      return null
    },
    [getSortedOptionIds, isOptionDisabled]
  )

  const focusAndSelect = useCallback(
    (e, optionId) => {
      clickHandler(e, optionId)
      const node = optRef && optRef[optionId]
      if (node && typeof node.focus === 'function') {
        node.focus()
      }
    },
    [clickHandler, optRef]
  )

  function handleKeypressEvent({ e, optionId, isDisabled }) {
    const key = getEventKey(e)
    const isSpaceEnterKey = [CANON_TO_EVENT_KEY.space, 'Space', 'Spacebar', CANON_TO_EVENT_KEY.enter].includes(key) && !isDisabled
    const isRightAndDownArrowKey = key === CANON_TO_EVENT_KEY.down || key === CANON_TO_EVENT_KEY.right
    const isLeftAndUpArrowKey = key === CANON_TO_EVENT_KEY.left || key === CANON_TO_EVENT_KEY.up

    if (isSpaceEnterKey) {
      e.preventDefault()
      clickHandler(e, optionId)
    }

    if (isRightAndDownArrowKey) {
      e.preventDefault()
      const nextId = getNextEnabledId(optionId, +1)
      if (nextId !== null) {
        focusAndSelect(e, nextId)
      }
    }

    if (isLeftAndUpArrowKey) {
      e.preventDefault()
      const prevId = getNextEnabledId(optionId, -1)
      if (prevId !== null) {
        focusAndSelect(e, prevId)
      }
    }
  }

  return {
    handleKeypressEvent,
  }
}

const OptionPickerContext = createContext()
const OptionsListItemContext = createContext()

export const OptionPicker = forwardRef(({
  children,
  id,
  onClickHandler = () => {},
  customCSS = null,
  size = 'md',
  variant = 'horizontal',
  defaultActiveOption = -1,
  ariaLabel,
  ariaLabelledBy,
  ariaDescribedBy,
  errorMsg = '',
}, ref) => {
  const instanceId = useId()
  const groupErrorId = `option-picker-${instanceId}-error`
  const groupRef = useRef(null)
  const [automaticTitleId, setAutomaticTitleId] = useState()
  const [activeOptionID, setActiveOptionID] = useState(defaultActiveOption)
  const optionRef = useRef()
  const optRef = useRef({}) // map: optionId -> DOM node

  // Map of optionId -> { optionId, isDisabled }
  const [itemsMeta, setItemsMeta] = useState({})

  useEffect(() => {
    if (ariaLabel || ariaLabelledBy) {
      setAutomaticTitleId(undefined)
      return
    }
    const group = groupRef.current
    if (!group) return
    const insideTitle = Array.from(group.querySelectorAll('[data-sui-option-picker-title]'))
      .find((title) => title.closest('[role="radiogroup"]') === group)
    const previous = group.previousElementSibling
    const title = insideTitle || (previous?.hasAttribute('data-sui-option-picker-title') ? previous : null)
    setAutomaticTitleId(title?.textContent.trim() ? title.id : undefined)
  }, [children, ariaLabel, ariaLabelledBy])

  const registerOption = useCallback((optionId, isDisabled, errorId) => {
    setItemsMeta((prev) => {
      const existing = prev[optionId]
      if (existing && existing.isDisabled === isDisabled && existing.errorId === errorId) {
        return prev
      }
      return {
        ...prev,
        [optionId]: { optionId, isDisabled, errorId },
      }
    })
  }, [])

  const unregisterOption = useCallback((optionId) => {
    setItemsMeta((prev) => {
      if (!prev[optionId]) {
        return prev
      }
      const next = { ...prev }
      delete next[optionId]
      return next
    })
  }, [])

  const firstFocusableOptionId = React.useMemo(() => {
    const ids = Object.keys(itemsMeta)
      .map((id) => Number(id))
      .filter((id) => !Number.isNaN(id))
      .sort((a, b) => a - b)

    for (let i = 0; i < ids.length; i += 1) {
      const optionId = ids[i]
      if (!itemsMeta[optionId]?.isDisabled) {
        return optionId
      }
    }
    return undefined
  }, [itemsMeta])

  useImperativeHandle(ref, () => ({
    setActiveOption: (activeType) => {
      setActiveOptionID(activeType)
    },
  }))

  const clickHandler = (event, optionId) => {
    onClickHandler(optionId)
    setActiveOptionID(optionId)
  }

  const keyboardClickHandler = (event, optionId) => {
    onClickHandler(optionId)
    setActiveOptionID(optionId)
  }

  const setRef = (optionId) => (refEl) => {
    optRef.current[optionId] = refEl || null
  }

  const { handleKeypressEvent } = useCustomKeypress({
    itemsMeta,
    clickHandler: keyboardClickHandler,
    optRef: optRef.current,
  })
  const selectedErrorId = itemsMeta[activeOptionID]?.isDisabled
    ? undefined
    : itemsMeta[activeOptionID]?.errorId
  const description = [ariaDescribedBy, errorMsg ? groupErrorId : selectedErrorId].filter(Boolean).join(' ') || undefined
  const labelledBy = ariaLabelledBy || (!ariaLabel ? automaticTitleId : undefined)

  return (
    <>
      <OptionPickerContext.Provider
        value={{
          clickHandler,
          activeOptionID,
          setActiveOptionID,
          size,
          optionRef,
          setRef,
          handleKeypressEvent,
          firstFocusableOptionId,
          registerOption,
          unregisterOption,
        }}
      >
        <StyledOptionPicker
          data-sui
          ref={groupRef}
          id={id || `option-picker-${instanceId}`}
          customCSS={customCSS}
          role="radiogroup"
          aria-label={labelledBy ? undefined : (ariaLabel || 'Options')}
          aria-labelledby={labelledBy}
          aria-describedby={description}
          aria-invalid={errorMsg || selectedErrorId ? true : undefined}
          variant={variant}
        >
          {children}
        </StyledOptionPicker>
      </OptionPickerContext.Provider>
      {errorMsg && (
        <ErrorMessage
          id={groupErrorId}
          ariaHidden={false}
        >
          {errorMsg}
        </ErrorMessage>
      )}
    </>
  )
})

/** Props **/

OptionPicker.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  id: PropTypes.string,
  onClickHandler: PropTypes.func,
  customCSS: PropTypes.string,
  size: PropTypes.oneOf(['md', 'lg']),
  variant: PropTypes.oneOf(['vertical', 'horizontal']),
  defaultActiveOption: PropTypes.number,
  ariaLabel: PropTypes.string,
  ariaLabelledBy: PropTypes.string,
  ariaDescribedBy: PropTypes.string,
  errorMsg: PropTypes.string,
}

export const OptionPickerTitle = ({
  children = '',
  ariaLabel = '',
  id = undefined,
}) => {
  const instanceId = useId()
  const insidePicker = useContext(OptionPickerContext) !== undefined
  return (
    <StyledOptionLabel
      as={insidePicker ? 'li' : 'div'}
      role={insidePicker ? 'presentation' : undefined}
      data-sui
      data-sui-option-picker-title
      id={id || `option-picker-title-${instanceId}`}
    >
      {children || ariaLabel}
    </StyledOptionLabel>
  )
}

OptionPickerTitle.propTypes = {
  children: PropTypes.string,
  ariaLabel: PropTypes.string,
  id: PropTypes.string,
}

export const OptionsListItem = ({
  children,
  index = 0,
  ariaDescribedBy = undefined,
  errorMsg = 'This option is invalid. Choose another option.',
}) => {
  const instanceId = useId()
  const optionId = `option-${instanceId}`
  const errorId = `${optionId}-error`
  const {
    clickHandler,
    activeOptionID,
    setRef,
    handleKeypressEvent,
    firstFocusableOptionId,
    registerOption,
    unregisterOption,
  } = useContext(OptionPickerContext)

  const childType = children?.props?.type
  const isDisabled = childType === 'disabled'
  const isError = childType === 'error'
  const isSelected = activeOptionID === index && !isDisabled

  useEffect(() => {
    registerOption(index, isDisabled, isError ? errorId : undefined)
    return () => unregisterOption(index)
  }, [index, isDisabled, isError, errorId, registerOption, unregisterOption])

  // Roving tabIndex:
  // - If something is selected, only that item gets tabIndex=0.
  // - If nothing is selected (activeOptionID === -1), the first enabled option gets tabIndex=0.
  let tabIndex = -1
  if (!isDisabled) {
    if (isSelected || (activeOptionID === -1 && firstFocusableOptionId === index)) {
      tabIndex = 0
    }
  }

  return (
    <OptionsListItemContext.Provider value={{ index, isSelected }}>
      <StyledOptionsListItem
        data-sui
        onClick={!isDisabled ? (e) => clickHandler(e, index) : null}
        onKeyDown={(e) =>
          handleKeypressEvent({
            e,
            optionId: index,
            isDisabled,
          })
        }
        role="radio"
        id={optionId}
        aria-disabled={isDisabled}
        type={childType}
        disabled={isDisabled}
        tabIndex={tabIndex}
        ref={setRef(index)}
        aria-checked={isSelected}
        aria-describedby={
          isError
            ? [ariaDescribedBy, errorId].filter(Boolean).join(' ')
            : ariaDescribedBy
        }
      >
        {children}
        {isError && (
          <VisuallyHidden
            id={errorId}
            aria-hidden="true"
          >
            {errorMsg}
          </VisuallyHidden>
        )}
      </StyledOptionsListItem>
    </OptionsListItemContext.Provider>
  )
}

OptionsListItem.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  index: PropTypes.number,
  ariaDescribedBy: PropTypes.string,
  errorMsg: PropTypes.string,
}

// Marker to help identify this component across bundles (kept for safety)
OptionsListItem.__IS_OPTION_PICKER_ITEM__ = true

export const OptionsListLabel = ({
  type = '',
  label = 'option 1',
  children = null,
  alignItem = 'center',
}) => {
  const { size, optionRef } = useContext(OptionPickerContext)
  const { isSelected } = useContext(OptionsListItemContext)

  const isUnavailableStrike =
    type === 'unavailable-strike' || type === 'unavailable-strike-selected'

  // Visual selection must match the radio's checked state, including legacy
  // selected type names. The type still determines error/availability styling.
  let className = type
  if (isUnavailableStrike) {
    className = isSelected ? 'unavailable-strike-selected' : 'unavailable-strike'
  } else if (!type || type === 'selected' || type === 'deselected') {
    className = isSelected ? 'selected' : 'deselected'
  } else if (isSelected) {
    className = `${type} selected`
  }

  return (
    <StyledOptionsListLabel
      data-sui
      className={className}
      size={size}
      ref={optionRef}
      alignItem={alignItem}
    >
      {children && children}
      {!children && label}
      {isUnavailableStrike && <UnavailableStrikeStyles size={size} />}
    </StyledOptionsListLabel>
  )
}

OptionsListLabel.propTypes = {
  label: PropTypes.string,
  type: PropTypes.oneOf([
    'selected',
    'unavailable',
    'disabled',
    'error',
    'unavailable-strike',
    'unavailable-strike-selected',
    'deselected',
  ]),
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  alignItem: PropTypes.oneOf(['center', 'start', 'end']),
}

/** Compound Components **/

OptionPicker.OptionPickerTitle = OptionPickerTitle
OptionPicker.OptionsListItem = OptionsListItem
OptionPicker.OptionsListLabel = OptionsListLabel
