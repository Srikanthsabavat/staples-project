import { Formik, useFormikContext } from 'formik'
import debounce from 'lodash/debounce'
import isEmpty from 'lodash/isEmpty'
import isObject from 'lodash/isObject'
import PropTypes from 'prop-types'
import React, { useEffect, useCallback, useState } from 'react'
import { CANON_TO_EVENT_KEY, checkWindow, getEventKey } from '../../utility/helpers'
import { ButtonWrapper } from './Formik.styles'

const FocusOnFirstElementOrError = ({
  focusOnFirstElement = true,
  focusOnFirstError = true,
}) => {
  const {
    isValid,
    submitCount,
    isSubmitting,
    errors,
    dirty,
    values,
    touched,
    setFieldTouched,
  } = useFormikContext()
  const name = Object.keys(values)[0]

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const getFirstErrorKey = useCallback((object, keys = []) => {
    const firstErrorKey = Object.keys(object)[0]
    if (isObject(object[firstErrorKey])) {
      return getFirstErrorKey(object[firstErrorKey], [...keys, firstErrorKey])
    }
    return [...keys, firstErrorKey].join('.')
  })

  useEffect(() => {
    if (checkWindow()) {
      if (!isValid && submitCount !== 0 && isSubmitting && focusOnFirstError) {
        const firstErrorKey = getFirstErrorKey(errors)
        if (window.document.getElementsByName(firstErrorKey).length) {
          window.document.getElementsByName(firstErrorKey)[0].focus()
        }
      } else if (!dirty && isEmpty(touched) && focusOnFirstElement) {
        if (window.document.getElementsByName(name).length) {
          setFieldTouched(name, true, false)
          window.document.getElementsByName(name)[0].focus()
        }
      }
    }
  }, [
    submitCount,
    isValid,
    errors,
    isSubmitting,
    dirty,
    name,
    touched,
    getFirstErrorKey,
    setFieldTouched,
    focusOnFirstElement,
    focusOnFirstError,
  ])
  return null
}

FocusOnFirstElementOrError.propTypes = {
  focusOnFirstElement: PropTypes.bool,
  focusOnFirstError: PropTypes.bool,
}

export function FormikWrapper({
  initialValues,
  onSubmit = null,
  children,
  validationSchema = null,
  footerContent = null,
  enableReinitialize = false,
  defineSubmitOnForm = false,
  defineResetOnForm = false,
  disableSubmit = false,
  preventEnterKey = false,
  callbackFnOnErrors = () => {},
  callbackFnToFormikRef = () => {},
  customCSS = null,
  focusOnFirstElement = true,
  focusOnFirstError = true,
  formMethod = 'GET',
}) {

  const onKeyDown = (e) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.enter) {
      e.preventDefault()
    }
  }

  const preventSubmitBeforeMount = useCallback((e) => {
    e.preventDefault()
  }, [])

  // used to disable form utnil js loads, also can be used to prevent callbacks from executing after unmount.
  const [isMounted, setIsMounted] = useState(false)
  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleErrors = debounce(callbackFnOnErrors, 200)
  const formikRef = debounce(callbackFnToFormikRef, 200)

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={onSubmit}
      {...(enableReinitialize && {
        enableReinitialize,
      })}
      {...(validationSchema && {
        validationSchema,
      })}
    >
      {({ isSubmitting, ...rest }) => (
        <form
          {...(defineSubmitOnForm && {
            onSubmit: rest.handleSubmit,
          })}
          {...(preventEnterKey && {
            onKeyDown,
          })}
          {...(isSubmitting &&
            !isEmpty(rest.errors) &&
            handleErrors &&
            handleErrors(rest.errors, rest))}
          {...(formikRef && formikRef(rest))}
          {...(defineResetOnForm && {
            onReset: rest.handleReset,
          })}
          method={formMethod}
          {...(!isMounted && {
            onSubmit: preventSubmitBeforeMount,
          })}
          data-sui
        >
          <React.Fragment>{children}</React.Fragment>

          {footerContent && (
            <ButtonWrapper
              customCSS={customCSS}
              style={footerContent.style}
            >
              {footerContent.components.map((ele, index) => (
                <ele.component
                  isFormik
                  key={ele.props.id ? ele.props.id : index}
                  {...ele.props}
                  {...(ele.type === 'Submit' && {
                    onClickHandler: rest.handleSubmit,
                  })}
                  {...(ele.type === 'Submit' &&
                    disableSubmit && {
                    disabled: !rest.dirty,
                  })}
                  {...(ele.type === 'Reset' && {
                    onClickHandler: rest.handleReset,
                  })}
                >
                  {ele.btnLabel}
                </ele.component>
              ))}
            </ButtonWrapper>
          )}
          <FocusOnFirstElementOrError
            focusOnFirstElement={focusOnFirstElement}
            focusOnFirstError={focusOnFirstError}
          />
        </form>
      )}
    </Formik>
  )
}

// todo: instead of passing each prop one at a time we should support all formik wrapper props at once.
FormikWrapper.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  initialValues: PropTypes.object.isRequired,
  onSubmit: PropTypes.func,
  validationSchema: PropTypes.object,
  footerContent: PropTypes.shape({
    style: PropTypes.object,
    components: PropTypes.arrayOf(
      PropTypes.shape({
        component: PropTypes.object,
        btnLabel: PropTypes.string,
        props: PropTypes.object,
      })
    ),
  }),
  enableReinitialize: PropTypes.bool,
  defineSubmitOnForm: PropTypes.bool,
  defineResetOnForm: PropTypes.bool,
  disableSubmit: PropTypes.bool,
  callbackFnOnErrors: PropTypes.func,
  preventEnterKey: PropTypes.bool,
  callbackFnToFormikRef: PropTypes.func,
  customCSS: PropTypes.string,
  focusOnFirstElement: PropTypes.bool,
  focusOnFirstError: PropTypes.bool,
  formMethod: PropTypes.oneOf(['POST', 'GET']),
}
