import PropTypes from 'prop-types'
import React from 'react'
import { shouldUseMigratedComponentStyles } from '../../utility/componentStyleMigration'
import { useScopedCustomCSS } from '../../utility/customCSS'
import Picture from './Picture'
import styles from './ResponsiveImage.module.scss'
import { ResponsiveImageWrapper } from './ResponsiveImage.styles'

const responsiveImageClassName = styles['responsive-image']

/** Component **/
export function ResponsiveImage({
  images = [],
  lazyload = false,
  altText = '',
  id = '',
  customCSS = null,
  onImgLoad = null,
  className: classNameProp = '',
  ...rest
}) {
  const useMigratedStyles = shouldUseMigratedComponentStyles()
  const customClassName = useScopedCustomCSS(
    responsiveImageClassName,
    useMigratedStyles ? customCSS : null
  )
  const className = [responsiveImageClassName, classNameProp, customClassName].filter(Boolean).join(' ')

  if (useMigratedStyles) {
    return (
      <div
        id={id}
        className={className}
        data-sui
      >
        <Picture
          {...rest}
          altText={altText}
          lazyload={lazyload}
          srcMedia={['(max-width: 500px)', '(max-width: 800px)', '']}
          images={[...images]}
          onImgLoad = {onImgLoad}
        />
      </div>
    )
  }

  return (
    <ResponsiveImageWrapper
      id={id}
      data-sui
      customCSS={customCSS}
    >
      <Picture
        {...rest}
        altText={altText}
        lazyload={lazyload}
        srcMedia={['(max-width: 500px)', '(max-width: 800px)', '']}
        images={[...images]}
        onImgLoad = {onImgLoad}
      />
    </ResponsiveImageWrapper>
  )
}

ResponsiveImage.propTypes = {
  images: PropTypes.array,
  lazyload: PropTypes.bool,
  altText: PropTypes.string,
  id: PropTypes.string,
  customCSS: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.object,
    PropTypes.array,
  ]),
  className: PropTypes.string,
  onImgLoad: PropTypes.func,
}
