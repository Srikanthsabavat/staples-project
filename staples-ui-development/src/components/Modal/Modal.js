
import PropTypes from 'prop-types'
import React, {
  useState,
  useEffect,
  useRef,
  createContext,
  useContext,
} from 'react'
import ArrowLeftIcon from '../../icons/arrow-left'
import CloseIcon from '../../icons/close'
import { useScrollbarLock } from '../../utility/CustomHooks'
import {
  CANON_TO_EVENT_KEY,
  checkWindow,
  getEventKey,
} from '../../utility/helpers'
import { focusOnFirstElement, trapFocus } from '../../utility/TrapUtil'
import { Button } from '../Button/Button'
import {
  BackDrop,
  Wrapper,
  Body,
  CloseBar,
  CloseBtn,
  BtnWrapper,
  AlignBtnTxt,
  Header,
  HeaderTitlte,
  Footer,
} from './Modal.styles'

/** Component **/
const ModalContext = createContext()
export function Modal({
  showModal,
  children,
  closeOnBackdropClick = true,
  focusOnModalClosed = null,
  onClose = () => { },
  fullscreen = false,
  hasCloseButton = false,
  ariaLabels = { btnAriaLabel: 'Modal, Back' },
  customCSS = null,
  id = '',
  placement = 'center',
  isOverlay = true,
  height = '',
  showBackBtn = true,
  ...props
}) {
  const [show, setShow] = useState(showModal)
  const dialogRef = useRef()
  useScrollbarLock(id, show)
  const handleKeyDown = (event) => {
    trapFocus(event, dialogRef.current)
  }

  useEffect(() => {
    const modalRef = dialogRef.current
    setShow(showModal)
    if (showModal) {
      if (dialogRef && dialogRef.current) {
        window.addEventListener('keyup', onKeyUp, true)
        modalRef.addEventListener('keydown', handleKeyDown, true)
        focusOnFirstElement(dialogRef.current)
      }
    }
    return () => {
      // NOTE!! Please remove this disable and fix this error
      // eslint-disable-next-line react-hooks/exhaustive-deps
      if (dialogRef && dialogRef.current) {
        window.removeEventListener('keyup', onKeyUp, true)
        modalRef.removeEventListener('keydown', handleKeyDown, true)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showModal])

  useEffect(() => {
    if (!show) {
      if (focusOnModalClosed) {
        focusOnModalClosed.focus()
      } else if (checkWindow() && document.activeElement) {
        document.activeElement.focus()
      }
    }
  }, [focusOnModalClosed, show])

  const handleClickOutside = (e) => {
    if (!dialogRef.current.contains(e.target) && closeOnBackdropClick) {
      closeModal()
    }
  }

  const onKeyUp = (e) => {
    if (closeOnBackdropClick && getEventKey(e) === CANON_TO_EVENT_KEY.esc) {
      closeModal()
    }
  }

  const closeModal = () => {
    setShow(false)
    onClose()
  }

  return (
    <>
      <ModalContext.Provider
        value={{
          placement,
          height,
          hasCloseButton,
          closeModal,
          showBackBtn,
          fullscreen,
          ariaLabels,
        }}
      >
        <BackDrop
          {...props}
          data-sui
          aria-label="Modal"
          show={show}
          onClick={handleClickOutside}
          onKeyUp={onKeyUp}
          placement={placement}
          isOverlay={isOverlay}
        >
          <Wrapper
            {...props}
            role="dialog"
            show={show}
            ref={dialogRef}
            customCSS={customCSS}
            id={id}
            placement={placement}
            fullscreen={fullscreen}
            isOverlay={isOverlay}
          >
            {children}
          </Wrapper>
        </BackDrop>
      </ModalContext.Provider>
    </>
  )
}

/** Props **/

Modal.propTypes = {
  showModal: PropTypes.bool.isRequired,
  closeOnBackdropClick: PropTypes.bool,
  focusOnModalClosed: PropTypes.object,
  onClose: PropTypes.func,
  fullscreen: PropTypes.bool,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  hasCloseButton: PropTypes.bool,
  ariaLabels: PropTypes.object,
  customCSS: PropTypes.string,
  id: PropTypes.string,
  placement: PropTypes.oneOf(['center', 'bottom']),
  isOverlay: PropTypes.bool,
  height: PropTypes.string,
  showBackBtn: PropTypes.bool,
}

export const ModalHeader = ({ children }) => {
  const {
    hasCloseButton,
    closeModal,
    placement,
    showBackBtn,
    fullscreen,
    ariaLabels,
  } = useContext(ModalContext)

  const Close = () => (
    <CloseBar data-sui>
      <CloseBtn
        aria-label="Close"
        type="button"
        onClick={closeModal}
        placement={placement}
      >
        <CloseIcon
          color="color_gray_600"
        />
      </CloseBtn>
    </CloseBar>
  )

  const BackBtn = () => (
    <BtnWrapper data-sui>
      <Button onClickHandler={closeModal}>
        <ArrowLeftIcon
          size={24}
          color="color_white"
        />
        <AlignBtnTxt aria-label={ariaLabels.btnAriaLabel}>Back</AlignBtnTxt>
      </Button>
    </BtnWrapper>
  )

  return (
    <Header data-sui>
      {fullscreen && placement === 'center' && showBackBtn ? <BackBtn /> : null}
      <HeaderTitlte>
        {children}
        {hasCloseButton ? <Close /> : null}
      </HeaderTitlte>
    </Header>
  )
}

export const ModalBody = ({ children }) => {
  const { placement, height } = useContext(ModalContext)
  return (
    <Body
      data-sui
      placement={placement}
      height={height}
    >
      {children}
    </Body>
  )
}

export const ModalFooter = ({ children }) => {
  const { placement } = useContext(ModalContext)
  return <>{placement === 'bottom' ? <Footer data-sui>{children}</Footer> : null}</>
}

/** Compound Components **/

Modal.Header = ModalHeader
Modal.Body = ModalBody
Modal.Footer = ModalFooter

/** Props **/
ModalHeader.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
}

ModalBody.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
}

ModalFooter.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
}
