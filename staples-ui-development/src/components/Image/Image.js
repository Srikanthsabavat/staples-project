
import PropTypes from 'prop-types'
import React, { forwardRef, useCallback, useEffect, useRef } from 'react'
import { shouldUseMigratedComponentStyles } from '../../utility/componentStyleMigration'
import { useScopedCustomCSS } from '../../utility/customCSS'
import styles from './Image.module.scss'
import { Img } from './Image.styles'

const imageClassName = styles.image

export const Image = forwardRef(({
  srcMedia: sizes = [],
  images: srcSet = [],
  altText: alt = '',
  src = '',
  ariaLabelledby = '',
  ariaLabel = '',
  width = '',
  height = '',
  tabIndex = null,
  lazyload = true,
  isInPictureTag = false,
  onImgLoad = null,
  id = null,
  customCSS = null,
  className: classNameProp = '',
} = {}, forwardedRef) => {
  const useMigratedStyles = shouldUseMigratedComponentStyles()
  const customClassName = useScopedCustomCSS(
    imageClassName,
    useMigratedStyles ? customCSS : null
  )
  const className = [imageClassName, classNameProp, customClassName].filter(Boolean).join(' ')
  const style = {
    ...width && { '--sui-image-width': width },
    ...height && { '--sui-image-height': height },
  }

  // Only use strings to set srcSet. If we get an array, join with commas.
  const srcSetString = typeof srcSet === 'object' ? srcSet.join(', ') : srcSet
  const srcProps = src ? { src } : {}
  const imgRef = useRef(null)

  const setImgRef = useCallback(ref => {
    imgRef.current = ref
  }, [imgRef])

  const setForwardedRef = useCallback(ref => {
    if (!forwardedRef) {
      return
    }

    if (typeof forwardedRef === 'function') {
      forwardedRef(ref)
    }
  }, [forwardedRef])

  // If using the picturefill polyfill, we must re-evaluate on mount and when the `srcSet` or `src`
  // changes.
  useEffect(() => {
    if (typeof window !== 'undefined' && window.picturefill && imgRef.current && !isInPictureTag) {
      window.picturefill({
        reevaluate: true,
        elements: [imgRef.current],
      })
    }
  }, [imgRef, srcSetString, src, isInPictureTag])

  // Always render image sources during SSR and let the browser handle lazy loading.
  srcProps.srcSet = srcSetString
  srcProps['data-srcset'] = srcSetString
  srcProps['data-sizes'] = sizes.length > 0 ? sizes.join(' ,') : 'auto'
  srcProps.sizes = sizes.length > 0 ? sizes.join(', ') : null

  if (lazyload) {
    // Use native lazy loading for browsers that support it.
    srcProps.loading = 'lazy'
    srcProps.decoding = 'async'
  } else {
    // Since lazyload is the default, any images specifically passing lazyload: false
    // should be rendered as fast as possible.
    // These are typically images for hero banners and affect Largest Contentful Paint.
    srcProps.decoding = 'sync'
  }

  Object.assign(srcProps, {
    width,
    height,
  },
    {
      ...ariaLabelledby &&
      {
        'aria-labelledby': ariaLabelledby,
      },
    },
    {
      ...ariaLabel &&
      {
        'aria-label': ariaLabel,
      },
    },
    {
      ...tabIndex &&
      {
        'tabIndex': tabIndex,
      },
    })

  if (useMigratedStyles) {
    return (
      <img
        alt={alt}
        {...srcProps}
        id={id}
        className={className}
        data-sui
        style={Object.keys(style).length ? style : undefined}
        onLoad={(event) => (onImgLoad ? onImgLoad(event, true) : null)}
        onError={(event) => (onImgLoad ? onImgLoad(event, false) : null)}
        ref={e => {
          setForwardedRef(e)
          setImgRef(e)
        }}
      />
    )
  }

  return (
    <Img
      alt={alt}
      {...srcProps}
      id={id}
      data-sui
      customCSS={customCSS}
      onLoad={(event) => (onImgLoad ? onImgLoad(event, true) : null)}
      onError={(event) => (onImgLoad ? onImgLoad(event, false) : null)}
      ref={e => {
        setForwardedRef(e)
        setImgRef(e)
      }}
    />
  )
})

Image.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string),
  lazyload: PropTypes.bool,
  srcMedia: PropTypes.array,
  altText: PropTypes.string,
  ariaLabelledby: PropTypes.string,
  ariaLabel: PropTypes.string,
  width: PropTypes.string,
  height: PropTypes.string,
  tabIndex: PropTypes.string,
  src: PropTypes.string,
  id: PropTypes.string,
  customCSS: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.object,
    PropTypes.array,
  ]),
  className: PropTypes.string,
  isInPictureTag: PropTypes.bool,
  onImgLoad: PropTypes.func,
}
